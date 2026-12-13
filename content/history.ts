// Professional history: founder-supplied Professional Master Resume, December 2026,
// pp. 2–6 and 10–12. Years refer to the stated roles, not legal incorporation.
export const founderProfile = {
  summary:
    "MD Shahriar began in retail sales in 2015, founded TECH & GEAR in Dhaka in 2023 and has led TNG GROUP BD as Director and CEO since 2025.",
  linkedIn: "https://www.linkedin.com/in/md-shahriar-77a152222/",
  biography: [
    "MD Shahriar’s first business experience was on the shop floor. From 2015 to 2018, he worked in sales at KGN SHAREE Bitan, presenting products and helping customers choose between them. In 2018 he became shop manager at Jilani Fabrics. His responsibilities grew beyond individual sales to include customer service, sales coordination and the daily running of the store. He also began working independently on social media and digital content, learning how to communicate with customers outside the shop.",
    "From 2020 to 2024, Shahriar worked in sales and marketing management at KRY International. During this period, The Millennium University in Dhaka awarded him a Bachelor of Business Administration in 2021. His move into entrepreneurship overlapped with this part of his career. In 2023 he founded TECH & GEAR, a consumer technology retailer in Dhaka, and took responsibility for its commercial direction and customer experience.",
    "At TECH & GEAR, his work covers what happens before and after someone buys a phone. A customer might need help comparing devices, understanding a trade-in or following up about a warranty. These are different conversations, often about the same purchase. Shahriar uses questions from customers and difficulties observed in the showroom to decide which steps need clearer ownership and where better information could help.",
    "Since 2025, he has led TNG GROUP BD as Director and CEO. His work at the group brings the lessons of the showroom into decisions about how its businesses should operate. Each business has a distinct role, while the group develops shared ways to handle information, coordinate work and decide who can approve a change. TECH & GEAR supplies the commercial experience. As lead systems architect for TNG OS, Shahriar is developing the group’s approach to connecting business records, events and the work that follows them.",
    "His responsibilities at group level include setting portfolio direction and deciding where automation belongs. In the model he is developing, AI can prepare a draft or identify an issue for review. A person with the appropriate authority decides whether to act. That distinction matters as the group explores businesses beyond retail and determines which ideas are ready to move forward.",
  ],
};

// Professional milestones use years from the founder-supplied resume.
export const founderTimeline = [
  { period: "2015–2018", title: "Retail sales", organization: "KGN SHAREE Bitan", detail: "Frontline sales, product presentation and customer assistance." },
  { period: "2018 onward", title: "Shop management", organization: "Jilani Fabrics", detail: "Customer service, sales coordination and day-to-day retail operations." },
  { period: "2020–2024", title: "Sales and marketing management", organization: "KRY International", detail: "Commercial and marketing management, alongside the transition into entrepreneurship." },
  { period: "2021", title: "Bachelor of Business Administration", organization: "The Millennium University, Dhaka", detail: "Business administration studies completed." },
  { period: "2023 onward", title: "Founder", organization: "TECH & GEAR", detail: "Founded the consumer technology retail business in Dhaka." },
  { period: "2025 onward", title: "Director and CEO", organization: "TNG GROUP BD", detail: "Group strategy, business development and the design of TNG OS." },
] as const;

export const groupMilestones = [
  { date: "2023", label: "TECH & GEAR founded", detail: "MD Shahriar founded the consumer technology retail business in Dhaka.", href: "/portfolio/tech-and-gear/", link: "Explore the operating business" },
  { date: "2025", label: "Group leadership and systems work", detail: "Shahriar began serving as Director and CEO of TNG GROUP BD and working on AI, automation and business development across the ecosystem.", href: "/leadership/", link: "Read the founder’s biography" },
  { date: "2026-12-09", displayDate: "9 Dec 2026", label: "Corporate website release", detail: "The independent corporate website published the group structure and portfolio profiles. A subsequent release added a city map to the Contact page.", href: "https://github.com/officialmdshahriar001/tng.bd/pull/5", link: "View the release record" },
] as const;
