export const FAQ_CATEGORIES = [
  {
    category: 'General',
    questions: [
      {
        question: 'What does Snatcho Labs actually do?',
        answer:
          'Snatcho Labs helps startups and businesses plan, build, automate, and scale practical technology—covering company websites, custom web apps, SaaS platforms, dashboards, ERP/CRM systems, AI workflow automation, and CTO advisory.',
      },
      {
        question: 'Are you a typical software agency or freelancers?',
        answer:
          'No. We work as a long-term technology partner. Our goal is not to bill extra hours—we advise you on what is worth building, recommend affordable ready-made tools where they make sense, and build reliable systems when custom work adds value.',
      },
      {
        question: 'Is Snatcho Labs different from Snatcho?',
        answer:
          'Yes. Snatcho Labs is strictly a business technology solutions and software engineering provider serving startups, SMEs, and enterprises. It operates independently of consumer shopping platforms and has its own offerings, service agreements, and team.',
      },
      {
        question: 'Do I need technical knowledge to start working with you?',
        answer:
          'Not at all. In our free 20-minute requirement conversation, you simply explain your business goals, bottlenecks, or idea in everyday language. We translate that into practical options, timelines, and clear pricing.',
      },
      {
        question: 'Can you work remotely with teams outside Navi Mumbai?',
        answer:
          'Yes. While based in Navi Mumbai, India, we work remote-first across India and internationally depending on project scope and communication overlap.',
      },
    ],
  },
  {
    category: 'Founder Program',
    questions: [
      {
        question: 'Is the ₹999/month Basic Plan enough to get started?',
        answer:
          'Yes, for idea-stage founders who need a clear technical manager/consultant, a clean 3–5 page starter website, domain/hosting/form setup, and database management. Separate custom web app or mobile app product builds are quoted separately.',
      },
      {
        question: 'Who is eligible for the Founder Program?',
        answer:
          'Student founders, early-stage startups, bootstrap builders, and pre-revenue teams actively building something new.',
      },
      {
        question: 'What is the difference between Monthly/Annual plans and one-time project fees?',
        answer:
          'The Founder Program (₹999, ₹2,499, or ₹4,999/month) is an ongoing advisory and starter-setup subscription that you can cancel anytime. Custom websites, dashboards, ERPs, or full software apps are scoped and quoted separately as one-time build projects.',
      },
      {
        question: 'Can I cancel my Founder Program subscription anytime?',
        answer:
          'Yes. All Founder Program plans have no lock-in contracts and can be cancelled anytime without penalties.',
      },
      {
        question: 'Do Standard and Premium plans include full custom app builds?',
        answer:
          'No—they include hands-on consultation, website setup features (such as payment gateway wiring on Standard or website chatbot on Premium), preferential support, and member discounts (20% on Standard, 35% on Premium) if you commission separate custom services.',
      },
    ],
  },
  {
    category: 'Business & Enterprise',
    questions: [
      {
        question: 'How do you price websites, ERPs, and custom software projects?',
        answer:
          'We publish clear starting benchmarks—websites from ₹15,000, business dashboards from ₹30,000, starter ERPs from ₹40,000, chatbots from ₹15,000, and custom web apps from ₹80,000. After a free 20-minute scoping call, you receive a fixed written proposal tailored to your exact features.',
      },
      {
        question: 'Do you sign NDAs before reviewing business processes or code?',
        answer:
          'Yes. Confidentiality is treated seriously, and mutual NDAs are executed before reviewing proprietary codebases, internal data workflows, or commercial documents.',
      },
      {
        question: 'Who owns the source code once a custom project is delivered?',
        answer:
          'You retain 100% ownership of the custom application code, repositories, and cloud configuration built specifically for your project upon agreed completion terms.',
      },
      {
        question: 'Do you provide hosting and maintenance after launch?',
        answer:
          'Yes. Managed hosting starts at ₹3,000/year and ongoing maintenance plans start at ₹5,000/year, or we can hand deployment cleanly over to your internal team.',
      },
    ],
  },
  {
    category: 'Pricing & Process',
    questions: [
      {
        question: 'Why are your starting prices more accessible than many large agencies?',
        answer:
          'Because we keep architectures practical, avoid inflated project overhead, reuse proven engineering building blocks cleanly, and focus only on features your business actually needs at this stage.',
      },
      {
        question: 'Is the first consultation really free?',
        answer:
          'Yes. Your first 20-minute requirement conversation is completely free, with zero obligation—focused on helping you understand realistic options and cost ranges.',
      },
      {
        question: 'How do we get started?',
        answer:
          'Consultation -> Requirement discussion -> Clear written proposal -> Build & Launch. Use our enquiry page or email labs@snatchoindia.com directly.',
      },
    ],
  },
];

// Flat list preserved for structured FAQ schema & concise previews
export const FAQ_ITEMS = [
  ...FAQ_CATEGORIES[0].questions.slice(0, 2),
  ...FAQ_CATEGORIES[1].questions.slice(0, 2),
  ...FAQ_CATEGORIES[2].questions.slice(0, 2),
];
