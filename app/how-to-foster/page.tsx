import Link from 'next/link';
import GuidePage from '@/components/GuidePage';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'How to Foster a Dog, Cat or Pet in Canada',
  description:
    'How to foster a pet in Canada: the steps, what rescues look for, who pays for what, how much time it takes, and caring for a foster pet in winter.',
  path: '/how-to-foster',
});

export default function HowToFosterPage() {
  return (
    <GuidePage
      eyebrow="Foster guide"
      title="How to foster a pet in Canada"
      intro="Fostering means giving a rescue animal a temporary home until it is adopted or ready to move on. Here is how it works, and what to ask before you say yes."
      cta={{
        heading: 'Ready to meet someone?',
        primary: { label: '🐾 Browse pets', href: '/pets' },
        secondary: { label: 'Create a foster profile', href: '/register/foster' },
      }}
    >
      <BreadcrumbJsonLd items={[{ name: 'How to Foster', path: '/how-to-foster' }]} />

      <h2>How to foster, step by step</h2>
      <ol>
        <li>
          <strong>Create a free foster profile.</strong> Tell rescues about your home, who lives
          there, which animals you can take and when you are available.
        </li>
        <li>
          <strong>Wait for approval.</strong> A person reviews every account. We email you within
          24&ndash;48 hours, and your account is activated once you reply.
        </li>
        <li>
          <strong>Find an animal.</strong> <Link href="/pets">Browse pets</Link> by species, city
          and who they get along with. Each listing shows the rescue&rsquo;s email if you have
          questions.
        </li>
        <li>
          <strong>Apply.</strong> Say why you would like to foster this animal and describe your
          daily schedule. You can also add a vet and a personal reference; ask them first.
        </li>
        <li>
          <strong>The rescue decides.</strong> It reviews your application, and you can follow the
          status from your dashboard.
        </li>
        <li>
          <strong>Arrange the placement together.</strong> From here, everything is between you and
          the rescue.
        </li>
      </ol>

      <h2>What rescues look for</h2>
      <p>
        You need to be an adult to have an account here. Each rescue then sets its own requirements.
        Common ones include:
      </p>
      <ul>
        <li>time each day for feeding, exercise and company</li>
        <li>a quiet space where the animal can settle, away from other pets at first</li>
        <li>your own pets being healthy and up to date on vaccines</li>
        <li>a way to get the animal to vet appointments</li>
      </ul>
      <p>
        You do not always need experience, but say honestly what you have and have not done. Some
        animals need medication, training or a quieter home than others.
      </p>

      <h3>If you rent or live in a condo</h3>
      <p>
        Check before you apply. In Ontario, a lease generally cannot ban pets, but a
        condo corporation&rsquo;s own rules can. In British Columbia, landlords decide whether pets are
        allowed. Other provinces have their own rules, and some cities limit the number of pets or
        require a dog licence. This is general information, not legal advice.
      </p>

      <h2>What does fostering cost?</h2>
      <p>
        <strong>It varies by rescue, so ask before you agree.</strong> Some rescues cover vet care,
        food and supplies. Others ask fosters to provide some of these. Good questions to ask:
      </p>
      <ul>
        <li>Who pays for food, litter, a crate and other supplies?</li>
        <li>Who pays for vet care, and which clinic should I use?</li>
        <li>What should I do in an emergency, and who do I call after hours?</li>
        <li>What happens if the animal damages something or hurts someone?</li>
        <li>What happens if the placement is not working out?</li>
      </ul>
      <p>
        Get the answers in a written foster agreement before the animal comes home. Check whether
        your home or tenant insurance covers an animal you do not own, too.
      </p>

      <h2>How much time does it take?</h2>
      <p>
        Placements run from a short stay to several months, depending on the animal and the rescue.
        Puppies, kittens and animals recovering from illness usually need more of your day than a
        settled adult. Tell the rescue about your work hours, travel plans and end date, if you have
        one.
      </p>

      <h2>Caring for a foster pet in a Canadian winter</h2>
      <ul>
        <li>
          Keep outings short in very cold weather, and watch for signs of discomfort. Ears, tails
          and toes get frostbite most easily.
        </li>
        <li>A coat helps short-haired and lean dogs. Booties protect paws from ice and road salt.</li>
        <li>Wash and dry paws after walks to remove salt.</li>
        <li>
          Keep antifreeze well out of reach. It is extremely poisonous to dogs and cats, so call a
          vet right away if you think an animal has swallowed any.
        </li>
        <li>Do not leave an animal in a cold car.</li>
      </ul>
      <p>
        These tips follow the{' '}
        <a href="https://canadianveterinarians.net/related-resources/cold-weather-and-pets"
          target="_blank" rel="noopener noreferrer">
          Canadian Veterinary Medical Association&rsquo;s cold weather advice
        </a>
        . For a health concern, contact the rescue or a vet.
      </p>

      <h2>Where Foster A Wag fits in</h2>
      <p>
        We connect foster families with rescues. Once you are connected, the placement, the costs
        and the animal&rsquo;s care are between you and the rescue, and we are not responsible for
        them. See our <Link href="/terms">Terms of Service</Link>, or read the{' '}
        <Link href="/faq">FAQ</Link> for quick answers.
      </p>
    </GuidePage>
  );
}
