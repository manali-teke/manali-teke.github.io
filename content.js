/* =====================================================================
   CONTENT FILE: the only file you need to edit to update your website.
   =====================================================================

   Quick rules (README.md has the full guide):
   - Text goes inside "double quotes". To use a " inside text, write \"
   - Every item in a list ends with a comma.
   - Leave a value empty ("") or a list empty ([]) to hide it.
   - Simple HTML works in text: <em>italic</em>, <strong>bold</strong>,
     <a href="https://...">link</a>
   - Search for TODO to find placeholders for things not in your CV.
*/

window.SITE = {

  /* ------------------------------------------------------------------
     SETTINGS
     ------------------------------------------------------------------ */
  settings: {
    lastUpdated: "December 2026",
    showPlaceholders: true,     // true = show labeled boxes where photos/figures are missing
    newsShown: 5                // news items on the about page
  },

  /* ------------------------------------------------------------------
     PROFILE (used on every page)
     ------------------------------------------------------------------ */
  profile: {
    firstName: "Manali",
    lastName: "Teke",
    pronouns: "she/her/hers",                      // TODO (optional), e.g. "she/her"
    subtitle: "PhD student in Computer Science at <a href=\"https://www.csc.ncsu.edu/\">North Carolina State University</a>",

    // Your photo: save it as assets/img/profile.jpg (portrait, ~800×1000), then:
    // photo: "assets/img/profile.jpg",
    photo: "assets/img/profile.png",                         // TODO
    // Small text shown under the photo (office, city). "" hides it.
    photoCaption: "<a href=\"mailto:mkteke@ncsu.edu\">mkteke@ncsu.edu</a>",

    authorNames: ["M. K. Teke"],       // your name in author lists (shown in bold)

    email: "mkteke@ncsu.edu",
    // The "cv" tab opens this PDF in a new tab. To update your CV, replace the file
    // (keep the same name) and the site will always link to the newest version.
    cv: "assets/files/Manali_Teke_CV.pdf",
    links: {
      scholar: "",                     // TODO: Google Scholar URL
      linkedin: "https://www.linkedin.com/in/manali-teke",
      github: "",                      // TODO: "https://github.com/your-username"
      orcid: "",                       // TODO: "https://orcid.org/0000-..."
      bluesky: "",
      twitter: ""
    }
  },

  /* ------------------------------------------------------------------
     ABOUT PAGE (home)
     ------------------------------------------------------------------ */
  about: {
    bio: [
      "My research is in <strong>Human-Centered Software Engineering</strong>. I study how people interact with AI and developer tools, and I design tools that help developers collaborate more effectively and more equitably.",
      "I combine software engineering, user-centered system design, and empirical HCI. Much of my work focuses on <strong>remote and pair programming</strong>: who gets heard in a collaboration, how tools can unintentionally leave people out, and how AI can step in to help. I build research systems, such as a real-time AI facilitator for collaborative programming in VS Code, and evaluate them through interviews, surveys, and lab studies.",
      "Before my PhD, I completed an MS at NC State with a thesis on inclusive remote pair programming, advised by Dr. Sandeep Kaur Kuttal. I have also worked on research and engineering at NVIDIA and at the German Aerospace Center (DLR)."
    ],
    // One sentence about what you're looking for. Set to "" when it no longer applies.
    seeking: "I am looking for <strong>Summer 2027 research internships</strong> in HCI, AI, and software engineering."
  },

  /* ------------------------------------------------------------------
     NEWS: newest first. Add new items at the TOP.
     ------------------------------------------------------------------ */
  news: [
    { date: "Dec 2026", text: "Awarded Spring'27 Mentored Teaching Fellowship by College of Engineering." },
    { date: "Sep 2026", text: "Started serving as UGSA Representative for the CSC Graduate Student Association." },
    { date: "Aug 2026", text: "Wrapped up my summer at the <strong>German Aerospace Center (DLR)</strong> in Braunschweig, where I built a Web API for orchestrating digital twin simulations." },
    { date: "2026", text: "Selected as a <strong>DAAD RISE Professional</strong> fellow. <a href=\"https://www.daad.de/rise/en/rise-professional/about-the-program/reports/\" target=\"_blank\" rel=\"noopener\">Featured on DAAD website</a> &middot; <a href=\"https://csc.ncsu.edu/2026/10/manali-tekes-internship-abroad/\" target=\"_blank\" rel=\"noopener\">Featured on CSC News</a>." },
    { date: "2026", text: "<em>RemoteCollabEval for Inclusive Remote Pair Programming</em> is under review at <strong>ICSE 2027</strong> (SEIS track)." },
    { date: "2026", text: "Our study of how LLMs are reshaping software engineering practice is under review at <strong>ACM TOSEM</strong>." },
    { date: "2026", text: "Two papers published at <strong>HCI International 2026</strong> on gender and equitable participation in remote collaboration." },
    { date: "2025", text: "Won <strong>Best Use of MongoDB</strong> at HackNC State 2025." },
    { date: "Aug 2025", text: "Began my PhD in Computer Science at NC State." },
    { date: "Jul 2025", text: "Defended my MS thesis, <em>Pair Equity: A User-Centered Tool for Remote Pair Programming Collaborations</em>." },
    { date: "Aug 2024", text: "Joined NC State as a Graduate Research Assistant." }
  ],

  /* ------------------------------------------------------------------
     PUBLICATIONS
     id:       short unique name (research projects refer to it)
     status:   "published", "review", or "preprint"
     summary:  2–3 plain-language sentences
     Add new papers at the TOP.
     ------------------------------------------------------------------ */
  publications: [
    {
      id: "rce-pairing",
      status: "review",
      title: "From Inspection to Intervention: RemoteCollabEval for Inclusive Remote Pair Programming",
      authors: ["M. K. Teke", "S. K. Kuttal"],
      venue: "Under review at ICSE 2027, Software Engineering in Society (SEIS) Track",
      year: "2027",
      // TODO: refine this summary in your own words
      summary: "RemoteCollabEval is an HCI inspection method for surfacing inclusivity issues in remote collaboration software. This paper brings it to remote pair programming and goes from finding where tools leave partners out to designing interventions that address it.",
      links: { pdf: "", preprint: "" }
    },
    {
      id: "ai-use-discretion",
      status: "review",
      title: "Who Can Say No to AI? Toward Inclusive Adoption of AI Tools in Software Organizations",
      authors: ["S. Khanmohammadi", "M. K. Teke", "S. K. Kuttal"],
      venue: "Under review at ICSE 2026, Software Engineering for All (SE4ALL) Workshop",
      year: "",
      summary: "Employers increasingly encourage, track, and evaluate the use of AI coding assistants, but the benefits of these tools vary across developers, tasks, and workflows. We propose <em>AI-use discretion</em>, the freedom to use, selectively use, or decline AI, as a dimension of inclusive software engineering. A survey of 33 experienced software professionals found encouragement beyond developers' task preferences to be the most common form of steering (70%), and encouragement was positively associated with perceived delivery pressure.",
      links: { pdf: "", preprint: "" }
    },
    {
      id: "inside-the-shift",
      status: "review",
      title: "Inside the Shift: How LLMs Are Reshaping Software Engineering Practice Through the Lens of Experienced Professionals",
      authors: ["M. K. Teke", "S. Khanmohammadi", "R. Tiwari", "A. Garg", "S. K. Kuttal"],
      venue: "Under review at ACM Transactions on Software Engineering and Methodology (TOSEM)",
      year: "",
      summary: "An empirical study of how large language models are changing software engineering work, told through the experiences of seasoned practitioners: what has shifted in their workflows, skills, and judgment since LLM tools entered their teams.",
      links: { pdf: "" }
    },
    {
      id: "gender-at-play",
      status: "published",
      title: "Gender at Play: How an Inclusive Collaboration Tool Shapes Remote Pair Programming",
      authors: ["M. K. Teke", "M. Sanghavi", "R. K. Madhu", "S. K. Kuttal"],
      venue: "HCI International 2026: Learning and Collaboration Technologies, LNCS vol. 16732, Springer",
      year: "2026",
      // TODO: refine using your abstract
      summary: "We examine how an inclusive collaboration tool changes the dynamics of remote pair programming, looking at how partners of different genders participate, lead, and contribute when the tool is designed with equity in mind.",
      links: { doi: "https://doi.org/10.1007/978-3-032-30781-1_20", pdf: "", slides: "" },
      bibtex: `@inproceedings{teke2026gender,
  title     = {Gender at Play: How an Inclusive Collaboration Tool Shapes Remote Pair Programming},
  author    = {Teke, Manali K. and Sanghavi, M. and Madhu, R. K. and Kuttal, Sandeep Kaur},
  booktitle = {Learning and Collaboration Technologies (HCII 2026)},
  series    = {Lecture Notes in Computer Science},
  volume    = {16732},
  publisher = {Springer, Cham},
  year      = {2026},
  doi       = {10.1007/978-3-032-30781-1_20}
}`
    },
    {
      id: "whos-left-out",
      status: "published",
      title: "Who’s Left Out? A Case Study on Promoting Equitable Participation in Remote Collaboration Software",
      authors: ["S. A. Mason", "N. Meuser", "A. Si", "S. Sthapit", "S. Leon", "M. K. Teke", "S. K. Kuttal"],
      venue: "HCI International 2026: Human-Computer Interaction, LNCS vol. 16704, Springer",
      year: "2026",
      // TODO: refine using the abstract
      summary: "A case study of how remote collaboration software can unintentionally exclude some participants, and of design directions that promote more equitable participation across collaborators.",
      links: { doi: "https://doi.org/10.1007/978-3-032-29593-4_32", pdf: "" },
      bibtex: `@inproceedings{mason2026whos,
  title     = {Who's Left Out? A Case Study on Promoting Equitable Participation in Remote Collaboration Software},
  author    = {Mason, S. A. and Meuser, N. and Si, A. and Sthapit, S. and Leon, S. and Teke, Manali K. and Kuttal, Sandeep Kaur},
  booktitle = {Human-Computer Interaction (HCII 2026)},
  series    = {Lecture Notes in Computer Science},
  volume    = {16704},
  publisher = {Springer, Cham},
  year      = {2026},
  doi       = {10.1007/978-3-032-29593-4_32}
}`
    }
  ],

  /* ------------------------------------------------------------------
     RESEARCH PROJECTS
     Each project appears as a card on the Research page and gets its own
     detail page (project.html?id=...).
     image:  e.g. "assets/img/ai-facilitator.png" (wide, 16:9 or 4:3)
     papers: ids of related publications
     ------------------------------------------------------------------ */
  research: [
    {
      id: "ai-facilitator",
      title: "AI facilitator for collaborative programming",
      description: "A VS Code extension that analyzes how a pair is collaborating and offers real-time, context-aware feedback.",
      status: "Ongoing, 2024 – present",
      image: "assets/img/teaser.png",
      problem: "Pair programmers often slip into unbalanced patterns: one partner dominates the keyboard or the conversation while the other disengages. These patterns are hard to notice in the moment, and today's IDEs don't surface them.",
      approach: [
        "Designed and built a Visual Studio Code extension (JavaScript/HTML/CSS, Python, WebSockets, MongoDB) for real-time collaborative programming.",
        "Built a pipeline that analyzes multimodal interaction data, including video, audio, and keystrokes, to understand how the collaboration is going.",
        "Gives the pair actionable, context-aware feedback while they work."
      ],
      findings: [
        "In an IRB-approved formative evaluation with 18 participants, the tool scored in the top 10% of 468 benchmarked products on the User Experience Questionnaire (UEQ)."
      ],
      role: "Lead researcher and developer",
      tags: ["Human–AI collaboration", "VS Code", "Multimodal analysis", "User study"],
      papers: [],
      links: { code: "", video: "" }   // TODO: a short demo video would be great here
    },
    {
      id: "inclusive-pairing",
      title: "Equity in remote pair programming",
      description: "How collaboration tools shape who participates, from my MS thesis tool Pair Equity to methods that catch inclusivity problems early.",
      status: "2023 – present",
      image: "assets/img/personas.png",
      problem: "Remote pair programming is common in industry and education, but collaboration platforms can amplify existing gaps. Partners of different genders and backgrounds don't always get equal opportunities to lead, speak, or contribute code.",
      approach: [
        "Designed <strong>Pair Equity</strong>, a user-centered tool for remote pair programming (MS thesis).",
        "Studied how an inclusive collaboration tool changes partner dynamics, with a focus on gender.",
        "Contributed to a case study of equitable participation in remote collaboration software.",
        "Applied <em>RemoteCollabEval</em>, our lab's inspection method for surfacing inclusivity issues, to remote pair programming, moving from inspection to intervention."
      ],
      findings: [],                    // TODO: 1–2 headline findings
      role: "Designer and developer of Pair Equity; lead author",
      tags: ["Remote collaboration", "Gender & inclusion", "Inspection methods"],
      papers: ["gender-at-play", "whos-left-out", "rce-pairing"],
      links: { thesis: "" }
    },
    {
      id: "llm-practice",
      title: "LLMs in software engineering practice",
      description: "What changes in day-to-day engineering work when LLMs arrive, as seen by experienced professionals.",
      status: "Under review",
      image: "assets/img/human-AI.jpeg",
      problem: "LLM-based tools have spread through software teams faster than our understanding of what they change. Experienced engineers are well placed to see the shift because they know what the work looked like before.",
      approach: [
        "Conducted an empirical study with experienced software professionals about how LLMs have changed their practice.",
        "Analyzed qualitative data to characterize shifts in workflows, skills, and professional judgment."
      ],
      findings: [],
      role: "Lead author",
      tags: ["LLMs", "Empirical SE", "Interviews"],
      papers: ["inside-the-shift", "ai-use-discretion"],
      links: {}
    }
  ],

  /* ------------------------------------------------------------------
     EXPERIENCE PAGE: newest first
     ------------------------------------------------------------------ */
  experience: [
    {
      dates: "May – Aug 2026",
      role: "Research Intern",                 // TODO: confirm your exact title at DLR
      org: "<a href=\"https://www.dlr.de/en/sc\">German Aerospace Center (DLR)</a>, Institute of Software Technology, Braunschweig, Germany",
      points: [
        "Architected a Web API for orchestrating digital twin simulations, implemented as FastAPI services conforming to the Open Geospatial Consortium (OGC) API – Processes standard.",
        "Engineered an asynchronous processing pipeline with Celery and Redis for job scheduling, S3 for scalable storage of large mesh inputs and simulation results, and custom webhooks for event-driven result delivery.",
        "Containerized the API and simulation services with Podman and managed collaborative development with GitLab.",
        "Investigated multi-step CWL DAGs for composable simulation workflows and event-driven execution."
      ]
    },
    {
      dates: "Jul – Dec 2022",
      role: "Software Intern, Tegra Software Team",
      org: "<a href=\"https://www.nvidia.com/\">NVIDIA</a>, India",
      points: [
        "Researched video encoder enhancement through rate-distortion optimization, developing performance optimizations for resource-constrained mobile processors.",
        "Built an automation framework with Python, Bash, and ffmpeg to test encoder changes across 15+ configurations and analyze video-quality metrics.",
        "Modified the C++ encoder implementation to achieve a 3.5% bitrate reduction over baseline."
      ]
    }
  ],

  /* ------------------------------------------------------------------
     TEACHING PAGE
     ------------------------------------------------------------------ */
  teaching: [
    {
      role: "Graduate Teaching Assistant",
      org: "NC State University",
      dates: "Aug 2025 – present",
      text: "Supported three software engineering and security courses (150+ graduate and 70+ undergraduate students) with Dr. Tim Menzies, Dr. Laurie Williams, and Dr. William Enck. Mentored graduate teams building real-world software tools, and led sessions on AI-driven requirements analysis, the software development lifecycle, project management, sustainable software engineering, and Green AI.",
      courses: []                      // TODO (optional): e.g. ["CSC 510: Software Engineering (Fall 2025)"]
    }
  ],
  outreach: [
    {
      role: "Instructor, SecureIT Workshops",
      org: "NC-MSEN Program, NC State University",
      dates: "Sep 2024 – Mar 2025",
      text: "Taught cybersecurity awareness workshops for middle school students with Dr. Isabella White."
    },
    {
      role: "Committee Lead, Interview Preparation",
      org: "Women in Computer Science (ACM-W), NC State",
      dates: "Sep 2024 – present",
      text: "Organize events, mentorship, and outreach to help women in computing prepare for technical interviews."
    }
  ],

  /* ------------------------------------------------------------------
     FOOTER CONTACT (every page)
     ------------------------------------------------------------------ */
  contact: {
    note: "The best way to reach me is by email.",
    office: ""                          // TODO (optional): office address
  }
};
