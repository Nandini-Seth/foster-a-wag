/**
 * Manages the read-only MANAGER login used by an automated assistant.
 *
 * Locally:
 *   npm run create-manager -- manager@yourdomain.com             create
 *   npm run create-manager -- reset manager@yourdomain.com       new password, re-enable
 *   npm run create-manager -- disable manager@yourdomain.com     lock out immediately
 *
 * In production, as a Cloud Run job using the deployed image. Anything a job
 * prints is kept in Cloud Logging, so generate the password on your own machine
 * and send only its hash:
 *   npm run create-manager -- hash
 *   gcloud run jobs execute migrate --args='scripts/create-manager.mjs,create,EMAIL,HASH'
 *
 * Plain JavaScript for the same reason as migrate.mjs: the runtime image has no
 * TypeScript toolchain, only the modules the standalone build traced.
 */
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import pg from 'pg';
import { loadEnv } from './load-env.mjs';

const COMMANDS = ['create', 'reset', 'disable', 'hash'];
const BCRYPT_HASH = /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/;

const USAGE = `Usage:
  create-manager [create] <email> [password-hash]
  create-manager reset <email> [password-hash]
  create-manager disable <email>
  create-manager hash                 generate a password and its hash; no database needed`;

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

async function generate() {
  // 24 base64url chars: unguessable, and safe to paste anywhere.
  const password = crypto.randomBytes(18).toString('base64url');
  return { password, hash: await bcrypt.hash(password, 12) };
}

async function main() {
  const args = process.argv.slice(2);
  const command = COMMANDS.includes(args[0]) ? args.shift() : 'create';

  if (command === 'hash') {
    const { password, hash } = await generate();
    console.log(`\n  password: ${password}      (keep this; it is not stored anywhere)`);
    console.log(`  hash:     ${hash}      (safe to pass to the production job)\n`);
    return;
  }

  const email = args[0]?.trim().toLowerCase();
  const suppliedHash = args[1];
  if (!email || !email.includes('@')) return fail(USAGE);
  if (suppliedHash && !BCRYPT_HASH.test(suppliedHash)) {
    return fail('That is not a valid password hash. Generate one with: create-manager hash');
  }

  loadEnv();
  if (!process.env.DATABASE_URL) return fail('DATABASE_URL is not set.');

  const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 1 });

  try {
    const { rows } = await pool.query('SELECT role FROM users WHERE email = $1', [email]);
    const existing = rows[0];

    if (command === 'create' && existing) return fail(`${email} already exists.`);
    if (command !== 'create' && !existing) return fail(`${email} does not exist.`);
    // Never let this script touch an admin, foster or rescue account.
    if (existing && existing.role !== 'MANAGER') return fail(`${email} is not a manager account.`);

    if (command === 'disable') {
      await pool.query(
        `UPDATE users SET status = 'REJECTED', status_updated_at = now()
         WHERE email = $1 AND role = 'MANAGER'`,
        [email]
      );
      console.log(`\n${email} is disabled and can no longer see anything.\n`);
      return;
    }

    const { password, hash } = suppliedHash ? { hash: suppliedHash } : await generate();

    if (command === 'create') {
      await pool.query(
        `INSERT INTO users (id, email, password_hash, role, email_verified, status, activated_at)
         VALUES ($1, $2, $3, 'MANAGER', true, 'ACTIVE', now())`,
        [crypto.randomUUID(), email, hash]
      );
    } else {
      // A new id as well as a new password: session cookies hold the user id and
      // last seven days, so this is what signs out anyone using the old login.
      // Nothing references a manager's id, so changing it is safe.
      await pool.query(
        `UPDATE users SET id = $1, password_hash = $2, status = 'ACTIVE', status_updated_at = now()
         WHERE email = $3 AND role = 'MANAGER'`,
        [crypto.randomUUID(), hash, email]
      );
    }

    console.log(`\nManager account ${command === 'create' ? 'created' : 'reset; old sessions are signed out'}.\n`);
    console.log(`  email:    ${email}`);
    console.log(password ? `  password: ${password}\n` : '  password: (the one your hash was made from)\n');
    if (password) console.log('This password is not stored anywhere and will not be shown again.\n');
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
