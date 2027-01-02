export type Question = {
  question: string;
  /** Plain text: it is shown on the page and repeated word for word in the FAQ markup. */
  answer: string;
  link?: { label: string; href: string };
};

export const FAQ_SECTIONS: { title: string; questions: Question[] }[] = [
  {
    title: 'Fostering a pet',
    questions: [
      {
        question: 'How do I foster a dog, cat or other pet through Foster A Wag?',
        answer:
          'Create a free foster profile, browse the animals listed by rescues, and apply to the one you would like to foster. The rescue reviews your application and decides. If it is a match, you and the rescue arrange the rest directly.',
        link: { label: 'Read the full guide', href: '/how-to-foster' },
      },
      {
        question: 'Does fostering a pet cost money?',
        answer:
          'It depends on the rescue. Some cover vet care, food and supplies, while others ask fosters to provide some of these. Ask the rescue what it covers during the foster process, before you agree to take an animal, and get the answer in writing.',
      },
      {
        question: 'What are the requirements to foster a pet?',
        answer:
          'You must be an adult to have a Foster A Wag account. Beyond that, each rescue sets its own requirements. Rescues often ask about your home, your schedule, other pets, and whether you can get an animal to vet appointments.',
      },
      {
        question: 'Can I foster a dog in an apartment or condo?',
        answer:
          'Often, yes, but check your housing rules first because they differ by province. In Ontario, a lease generally cannot ban pets, but a condo corporation’s own rules can. In British Columbia, a landlord can say no to pets. Tell the rescue what kind of home you have so it can suggest a suitable animal.',
      },
      {
        question: 'Can I foster a dog if I already have a dog or cat?',
        answer:
          'Often, yes, but it is up to the rescue. Some ask that your own pets are up to date on vaccines and that you can keep the foster animal in a separate space at first. Each listing shows whether the animal is known to be good with dogs or cats, or if that has not been tested.',
      },
      {
        question: 'How long does a foster placement last? Can I foster for a short time?',
        answer:
          'It varies with the animal and the rescue, from a short stay to several months. If you are only free for a weekend or a few weeks, say so when you apply and ask the rescue whether that works.',
      },
      {
        question: 'Can I adopt the pet I am fostering?',
        answer:
          'Sometimes. Adoption is the rescue’s decision and follows its own process, so ask early if you think you might want to. Foster A Wag does not handle adoptions.',
      },
    ],
  },
  {
    title: 'For rescues',
    questions: [
      {
        question: 'How does my rescue list animals that need foster homes?',
        answer:
          'Register your organization for free. Once your account is approved, you can post each animal with a photo, its health and temperament, its location, and the date it needs a home from.',
        link: { label: 'How it works for rescues', href: '/for-rescues' },
      },
      {
        question: 'What do you ask for before approving a rescue?',
        answer:
          'After you register, we email you to ask for the address where you are based and for proof that your organization is legitimate. A website helps too. A person reviews every account before it is activated.',
      },
      {
        question: 'Do you screen foster families for us?',
        answer:
          'We review every account before activating it, but that review is not a background check or an endorsement. Your rescue is responsible for vetting and choosing its own fosters.',
      },
    ],
  },
  {
    title: 'About Foster A Wag',
    questions: [
      {
        question: 'What is Foster A Wag?',
        answer:
          'Foster A Wag (fosterawag.ca) is a free Canadian platform where rescue organizations list animals that need foster homes and foster families find and apply for them. We are not a rescue or a shelter, and we do not own, house or place animals.',
        link: { label: 'About us', href: '/about' },
      },
      {
        question: 'Who is responsible once a foster and a rescue are connected?',
        answer:
          'The foster and the rescue are. Foster A Wag’s role is to connect you. The placement, the costs and the animal’s care are agreed and handled between the two of you, and we are not responsible for them. Put your agreement in writing before the animal changes hands.',
        link: { label: 'Terms of Service', href: '/terms' },
      },
      {
        question: 'How do I contact a rescue about an animal?',
        answer:
          'Open the animal’s listing. The rescue’s email address is shown under its name, so you can ask questions before you apply.',
        link: { label: 'Browse pets', href: '/pets' },
      },
      {
        question: 'Who can see my foster profile?',
        answer:
          'Foster profiles are never public. Once your profile is complete, approved rescues on the platform can see it, including your contact details and information about your home.',
        link: { label: 'Privacy Policy', href: '/privacy' },
      },
    ],
  },
];
