window.TRXL_EPISODE = {
  number: 250,
  date: "December 2026",
  title: "A Machine That's Building Machines",
  titleEm: "Building",
  subtitle: "An architect moves to the client side, and finds out how much of practice is how the incentives are arranged.",

  // Hero visual concept — design, contractor, owner
  hero: {
    concept:
      "Two diagrams side by side. Traditional delivery: design, contractor and owner as three separate dashed circles with clear gaps. Tesla: the same three circles almost fully overlapping in accent tints, one team.",
    elements: [
      "three separate dashed circles labeled Design, Contractor, Owner, captioned 'Traditional delivery / three separate entities'",
      "three overlapping tinted circles labeled D, C, O that breathe slightly toward each other, captioned 'Tesla / one team'",
      "mono caption line: Same industry · different incentives",
    ],
    cssNotes:
      "ep250-venn / ep250-group / ep250-apart / ep250-together / ep250-circles; in-flow under the subtitle. Motion off (or no JS) freezes the overlap.",
  },

  guest: {
    name: "Shweta Joshi, AIA",
    role: "Senior Design Manager",
    firm: "Tesla",
    portrait: "assets/shweta-joshi.png",
  },

  links: {
    listen: "https://trxl.co/250",
    newsletter: "https://www.trxl.co/leadership-edge-trxl-250/",
  },

  centralArgument:
    "Shweta Joshi spent almost ten years at HMC Architects on K-12, higher education and civic work, then went to work for the client. At Tesla the architect, engineer and contractor sit on one team and all work for the owner. She calls it design build 2.0. A lot of what architects call “how it works” turns out to be how the risk and the money are arranged. Change those, and the defensive paperwork, the slow approvals and the three-year wait for feedback all start to look like choices.",

  pullQuote: {
    text: "Yes, there are rules, but they're also written in sand, and you can stretch and challenge. And it's okay to challenge.",
    attribution: "Shweta Joshi, AIA, Senior Design Manager, Tesla",
  },

  stats: [
    { value: "6 mo", label: "Shweta's first six months at Tesla, in which two of her projects were completed. At a firm, one took a year or two" },
    { value: "3 years",  label: "how long feedback on a finished building used to take to reach her, by which time she'd almost forgotten the decisions" },
    { value: "1 day",    label: "to void, rewrite and approve a purchase order that would otherwise have needed five approvals" },
  ],

  question:
    "If you asked “why do we do it this way?” about your firm's three most time-consuming procedures, how many answers would be about the building rather than about protecting someone?",

  analysis: [
    {
      title: "One team, and the paperwork that loses its job",
      body: "When the owner, the designer and the builder are one organization, nobody reads the drawings looking for a mistake to profit from. The contractor stops executing a set handed over the wall and gets an equal say and equal stakes. The bigger change is the feedback loop. Shweta's first project is occupied, and what users say goes straight into the next one. At a firm, that information arrived three years later. Most firms can't put the owner and contractor on payroll, but when you go back and ask is a choice.",
    },
    {
      title: "Rules written in sand",
      body: "A project was starting the next day and a purchase order needed five approvals. Her manager suggested splitting it, and it was approved the same day. That attitude goes into the design too. One of her RFP templates opens with “No part is the best part,” and people question whether a roof needs two drains. The trade-off is honest: these buildings sit on leases and get replaced when the equipment changes, so efficiency comes first. Firms shouldn't copy that bargain wholesale, but they should know which rules exist because the building needs them.",
    },
    {
      title: "Where AI helps, and where she does it herself",
      body: "Shweta uses AI image tools and her own agentic kit when a project is fluid and she doesn't know what she's looking for. Once she knows exactly what she wants, she does it herself, because she can't trust an agent to change only the railing she asked about. Her AI QA/QC test catches the obvious, like California code on a project in Canada, and misses whether a finish schedule specifies the right product. That's the battle-tested judgment the code gurus carry, and it hasn't been written down.",
    },
  ],

  takeaways: [
    "List the five procedures that cost your teams the most time: fee and PO approvals, QA/QC sign-off, standard details, what goes in a CD set, and promotion criteria.",
    "For each one, answer three questions: who it protects, when it last caught a real problem, and how many days it adds to a typical project.",
    "Mark each one stone or sand. Pick one sand rule and run a 90-day experiment without it on a single project.",
    "Call the owner or facilities lead on your most recently occupied project and ask what's annoying the users. You won't get a three-month loop, but you'll beat three years.",
  ],

  // Ep 250 only — the stone-or-sand worksheet under the takeaways
  kit: {
    heading: "The worksheet for Steps 01 to 03",
    prompt:
`STONE OR SAND: a one-hour review

Procedure: ______________________________

1. Who does it protect?
   (the building, the public, the firm, one person)

2. When did it last catch a real problem?
   (a date and a project, or "can't remember")

3. How many days does it add to a typical project?

4. Stone or sand?
   Stone = it protects the building or the public.
   Sand  = it protects habit or someone's comfort.

5. If sand: what's the 90-day experiment,
   on which project, and who owns it?`,
    checklistHeading: "Five places to look first",
    checklist: [
      "Approval chains for fees and purchase orders. Shweta's PO needed five sign-offs and got through in a day.",
      "QA/QC sign-off, and what the last round caught",
      "Standard details. Her team asks whether a roof needs two drains or one.",
      "What goes in a CD set, and who each part is written to protect",
      "Promotion criteria, and whether years served are standing in for merit",
    ],
    passLine: "“No part is the best part.”",
    passAttr: "First line of Shweta's RFP template",
  },

  insights: [
    { title: "Design build 2.0",                 body: "Architect, engineer and contractor all work for the owner, so nobody reads the drawings hunting for a mistake to profit from." },
    { title: "Equal say, equal stakes",          body: "The contractor's field knowledge shapes the design instead of executing a set handed over the wall." },
    { title: "A machine that's building machines", body: "Short leases and changing equipment put efficiency first, and the low stakes are what let her iterate fast." },
    { title: "Years versus merit",               body: "Shweta thinks younger architects leave because time served, not merit, decides who moves up in a traditional firm." },
    { title: "The code guru gap",                body: "AI QA/QC catches the wrong code on a Canadian project but misses whether the spec matches what the design is trying to do." },
  ],

  bottomLine:
    "Shweta didn't leave architecture. She left an arrangement of incentives and found the same profession running at a different speed, with a contractor who has a real say and feedback that shows up while she still remembers the decision. Not every firm can or should build machines that build machines. But most firms carry rules, approval chains and career ladders nobody has questioned in years, and her experience shows how much of that is a choice.",

  closingQuote: "That messy middle is the most beautiful part.",
};
