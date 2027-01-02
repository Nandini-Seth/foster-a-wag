import Link from 'next/link';
import GuidePage from '@/components/GuidePage';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Find Foster Homes for Rescue Animals in Canada',
  description:
    'List dogs, cats and other rescue animals that need foster homes, for free. See how to register your Canadian rescue, get approved and review applications.',
  path: '/for-rescues',
});

export default function ForRescuesPage() {
  return (
    <GuidePage
      eyebrow="For rescues"
      title="Find foster homes for your animals"
      intro="List the animals that need a foster home, hear from families who want to help, and choose the right fit. It is free for Canadian rescues."
      cta={{
        heading: 'List your first animal',
        primary: { label: 'Register your rescue', href: '/register/rescue' },
        secondary: { label: 'Ask us a question', href: '/contact' },
      }}
    >
      <BreadcrumbJsonLd items={[{ name: 'For Rescues', path: '/for-rescues' }]} />

      <h2>How it works</h2>
      <ol>
        <li>
          <strong>Register your organization.</strong> Add your name, city, phone number, email and
          website.
        </li>
        <li>
          <strong>Get approved.</strong> We email you to confirm who you are. What we ask for is
          below.
        </li>
        <li>
          <strong>Post your animals.</strong> Add a photo, a description, health and temperament
          details, the location, and the date each animal needs a home from. You can mark an animal
          as urgent.
        </li>
        <li>
          <strong>Hear from fosters.</strong> Families apply through the site, and your email
          address is shown on each listing for questions. You can also browse foster profiles and
          contact people yourself.
        </li>
        <li>
          <strong>Choose your foster.</strong> Review each application from your dashboard, then
          accept or decline it. You arrange the placement directly with the family.
        </li>
      </ol>

      <h2>How we approve rescues</h2>
      <p>
        A person reviews every rescue before its account is activated. After you register, we email
        you within 24&ndash;48 hours to ask for:
      </p>
      <ul>
        <li>the address where you are based</li>
        <li>proof that your organization is legitimate</li>
      </ul>
      <p>A website is not required, but it helps us confirm who you are. You can post animals once your account is active.</p>

      <h2>What you will see from fosters</h2>
      <p>
        Foster profiles cover the type of home, whether there is a fenced yard, the number of adults
        and children, other pets, which animals they can take and when they are available. An
        application adds why they want to foster that animal, their daily schedule, and any vet and
        personal references they provide.
      </p>
      <p>
        We review accounts before activating them, but that is not a background check or an
        endorsement. <strong>You stay responsible for vetting and choosing your own fosters.</strong>
      </p>

      <h2>Writing a listing that gets applications</h2>
      <ul>
        <li>Use a clear, well-lit photo of the animal on its own.</li>
        <li>Describe a normal day with the animal: energy, habits and what it enjoys.</li>
        <li>
          Be open about medical needs, behaviour and any bite history. If you have not tested the
          animal with kids, dogs or cats, choose &ldquo;don&rsquo;t know&rdquo;.
        </li>
        <li>
          Say what you cover, such as vet care, food and supplies, and roughly how long you need a
          foster. It is one of the first things families ask.
        </li>
        <li>Set the listing to Pending once you have enough applications.</li>
      </ul>

      <h2>Where Foster A Wag fits in</h2>
      <p>
        We make the introduction. The foster agreement, the costs and the animal&rsquo;s care are
        between you and the foster family, and we are not responsible for them. We recommend putting
        the arrangement in writing before an animal changes hands. See our{' '}
        <Link href="/terms">Terms of Service</Link> and <Link href="/faq">FAQ</Link>.
      </p>
    </GuidePage>
  );
}
