(function () {
  const siteData = window.__cvSiteData || {};
  const projectData = window.__cvProjects || { projects: [] };

  const researchAreas = [
    {
      title: "Immersive learning environments",
      image: "assets/img/motif-immersive.webp",
      alt: "Abstract mixed-reality spatial grid and luminous learning portals.",
      text: "Digital games, VR, AR, and mixed reality environments for authentic learning and assessment."
    },
    {
      title: "Learning analytics & educational data mining",
      image: "assets/img/motif-analytics.webp",
      alt: "Abstract data constellations and analytic learning pathways.",
      text: "Behavioral traces, multimodal data, and interpretable models of how learners act and adapt."
    },
    {
      title: "Inclusive & adaptive learning design",
      image: "assets/img/motif-inclusive.webp",
      alt: "Abstract adaptive forms and inclusive learning pathways.",
      text: "Personalized learning environments for underrepresented learners, including learners with disabilities."
    },
    {
      title: "Generative-AI-empowered learning & agents",
      image: "assets/img/motif-genai.webp",
      alt: "Abstract neural-light strands and agentic feedback loops.",
      text: "Generative agents, teacher simulations, AI literacy, and evidence-based governance for AI in learning."
    },
    {
      title: "Engineering / STEM education",
      image: "assets/img/motif-stem.webp",
      alt: "Abstract STEM simulation lattice and calibrated light paths.",
      text: "XR simulation, STEM problem solving, engineering education, and computational design research."
    }
  ];

  const verifiedLinks = {
    scholar: "https://scholar.google.com/citations?user=b-epW38AAAAJ&hl=en",
    researchGate: "https://www.researchgate.net/profile/Jewoong-Moon",
    cv: "https://educatian.github.io/cv/",
    github: "https://github.com/Educatian",
    email: "mailto:jmoon19@ua.edu"
  };

  const scholarFallback = {
    profileUrl: verifiedLinks.scholar,
    // Verified against the Google Scholar profile on 2026-09-29 (all-time figures).
    asOf: "2026-09-29",
    summary: {
      totalCitations: 3351,
      hIndex: 26,
      i10Index: 47,
      sinceLabel: "All time · Sep 2026"
    },
    annualCitations: [
      { year: 2019, citations: 9 },
      { year: 2020, citations: 36 },
      { year: 2021, citations: 98 },
      { year: 2022, citations: 151 },
      { year: 2023, citations: 211 },
      { year: 2024, citations: 483 },
      { year: 2025, citations: 1124 },
      { year: 2026, citations: 1167 }
    ]
  };

  const globalCollaborators = [
    { name: "Wageningen University & Research", place: "Netherlands", lat: 51.9851, lon: 5.6636 },
    { name: "Leiden University", place: "Netherlands", lat: 52.1579, lon: 4.4852 },
    { name: "Maastricht University", place: "Maastricht, Netherlands", lat: 50.8514, lon: 5.6910 },
    { name: "Daegu National University of Education", place: "South Korea", lat: 35.8576, lon: 128.5906 },
    { name: "Enuma (EdTech)", place: "USA / South Korea", lat: 37.5665, lon: 126.9780 },
    { name: "Seoul National University", place: "Seoul, South Korea", lat: 37.4599, lon: 126.9519 },
    { name: "Korea University", place: "Seoul, South Korea", lat: 37.5895, lon: 127.0323 },
    { name: "Kongju National University", place: "Gongju, South Korea", lat: 36.4467, lon: 127.1190 },
    { name: "Kuala Lumpur", place: "Malaysia", lat: 3.1390, lon: 101.6869 },
    { name: "Syracuse University", place: "New York, USA", lat: 43.0481, lon: -76.1474 },
    { name: "Georgia State University", place: "Atlanta, Georgia, USA", lat: 33.7490, lon: -84.3880 },
    { name: "University of Oklahoma", place: "Norman, Oklahoma, USA", lat: 35.2059, lon: -97.4457 },
    { name: "Florida State University", place: "Tallahassee, Florida, USA", lat: 30.4419, lon: -84.2985 },
    { name: "New York City", place: "New York, USA", lat: 40.7128, lon: -74.0060 },
    { name: "Florida Gulf Coast University", place: "Fort Myers, Florida, USA", lat: 26.4634, lon: -81.7748 },
    { name: "Center for Innovative Research in Autism (CIRA)", place: "UA, USA", lat: 33.2098, lon: -87.5692 },
    { name: "Center for Youth Development & Intervention (CYDI)", place: "UA, USA", lat: 33.2118, lon: -87.5650 },
    { name: "Arizona State University (Dr. Siyuan Song's Lab)", place: "Tempe, Arizona, USA", lat: 33.4242, lon: -111.9281 }
  ];

  const homeCollaborator = {
    name: "The University of Alabama",
    place: "Tuscaloosa, USA",
    lat: 33.2098,
    lon: -87.5692
  };

  const worldAtlasUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";
  let worldCountries;
  let worldAtlasPromise;
  let globalMapRenderId = 0;

  const openScienceItems = [
    { title: "Google Scholar", text: "Citation profile and publication impact metrics.", href: verifiedLinks.scholar },
    { title: "ResearchGate", text: "Research profile and publication discovery.", href: verifiedLinks.researchGate },
    { title: "GitHub", text: "Educatian organization for public code and open guides.", href: verifiedLinks.github },
    { title: "Personal CV", text: "Auto-generated CV site and full scholarly record.", href: verifiedLinks.cv },
    // Placeholder for future verified repository, OSF, or dataset URLs supplied by the lab.
    { title: "Code releases", text: "Specific repositories are listed only when verified public URLs are supplied.", href: "" },
    { title: "Datasets", text: "Dataset links will be added only after a verified public archive URL is available.", href: "" }
  ];

  const projectSpotlightSpecs = [
    {
      title: "VR-based safety and autism training analytics",
      image: "assets/img/motif-immersive.webp",
      collaborationTitle: "Learning Analytics System Design & Validation",
      outcome: "Turns immersive behavior traces into interpretable evidence for training, flexibility, and social-interaction research."
    },
    {
      title: "Generative-AI agents for GEAR-UP and teacher learning",
      image: "assets/img/motif-genai.webp",
      collaborationTitle: "Generative-AI-Empowered Immersive Learning",
      outcome: "Connects AI agents, teacher simulations, and design-based research into mentored GenAI learning environments."
    },
    {
      title: "Engineering-education XR design",
      image: "assets/img/motif-stem.webp",
      collaborationTitle: "Engineering Education XR Design",
      outcome: "Builds immersive simulation and analytics workflows for authentic STEM and safety learning."
    }
  ];

  const people = [
    {
      group: "Current Members",
      current: true,
      items: [
        {
          name: "Dr. Jewoong Moon",
          role: "Director, Assistant Professor of Instructional Technology",
          avatar: "assets/img/moon-headshot.jpg",
          chips: ["Director", "Learning Analytics", "XR", "GenAI"],
          bio: "Studies digital game-based learning, inclusive immersive learning experience design, learning analytics, educational data mining, and adaptive learning systems."
        },
        {
          name: 'Idowu "David" Awoyemi',
          avatar: "assets/img/people/awoyemi.jpg",
          role: "Lab Manager, PhD Instructional Technology",
          chips: ["Lab Manager", "E-learning", "AI"],
          bio: "Researches e-learning, AI in learning, and instructional design. MEd Educational Technology, Federal University of Technology, Minna, Nigeria."
        },
        {
          name: "Stephen Abu",
          avatar: "assets/img/people/abu.jpg",
          role: "PhD Instructional Technology",
          chips: ["VR Simulation", "XR", "GenAI"],
          bio: "Studies VR simulation, extended reality, gamification, generative AI, and online learning."
        },
        {
          name: 'Mohammad "Mohi" Uddin',
          avatar: "assets/img/people/uddin.jpg",
          role: "PhD Instructional Technology; Graduate Senator & Ambassador",
          chips: ["AI", "Learning Theory", "Neurodiversity"],
          bio: "Studies AI in education, learning theories, teacher professional development, and neurodiversity in education. Author of 15+ published articles."
        },
        {
          name: "Samuel Opeyemi Olowolafe",
          avatar: "assets/img/people/olowolafe.jpg",
          role: "PhD Instructional Technology",
          chips: ["AI", "Online Learning", "Game-Based", "Math Education"],
          bio: "Works on education and intelligent transportation systems, with interests in AI in education, online learning, game-based learning, and mathematics education. Over a decade of secondary-school mathematics teaching. MEd Educational Technology, National Open University of Nigeria."
        },
        {
          name: "Vijesh Sharma",
          avatar: "assets/img/people/sharma.jpg",
          role: "PhD Instructional Technology",
          chips: ["Adaptive Learning", "VR Simulation", "Learning Analytics", "STEM"],
          keywords: ["workforce development"],
          bio: "Studies adaptive immersive learning, VR-based simulation design, learning analytics, and immersive training for STEM education and workforce development."
        }
      ]
    },
    {
      group: "Former Contributors",
      current: false,
      items: [
        {
          name: "Arezoo Ghooreian",
          avatar: "assets/img/people/ghooreian.jpg",
          role: "Graduate Research Assistant, PhD",
          chips: ["GRA", "AI", "Computational Thinking"],
          bio: "Works on instructional technology, AI in education, and game-making for computational thinking. MA ESL, Azad University, Iran."
        },
        {
          name: "Moses Oladele Ogunniran",
          avatar: "assets/img/people/ogunniran.jpg",
          role: "PhD Higher Education Administration, GRA",
          chips: ["GRA", "Access", "Student Success"],
          bio: "Focuses on postsecondary access, student success, graduate employability, and career-readiness interventions."
        },
        {
          name: "Empress Searight",
          avatar: "assets/img/people/searight.jpg",
          role: "PhD Instructional Technology",
          chips: ["Gamification", "AR", "STEM"],
          bio: "Researches gamification, game-based learning, and AR for STEM. Background in graphic design and instructional technology."
        },
        {
          name: "Jihane Amayou",
          avatar: "assets/img/people/amayou.jpg",
          role: "PhD Curriculum & Instruction",
          chips: ["Emerging Tech", "Digital Literacies", "AI"],
          bio: "Studies emerging technologies in education, student engagement, digital literacies, and AI in learning. MA Educational Technology, Bahcesehir University."
        }
      ]
    }
  ];

  const collaborations = [
    {
      title: "Learning Analytics System Design & Validation",
      status: "Active",
      partners: "CIRA, CYDI, Wageningen University & Research",
      text: "Trainer-facing analytics for autistic individuals' social-interaction dynamics, multimodal analytics in college mathematics collaboration, and analytics on MBA collaboration in a gamified asynchronous course."
    },
    {
      title: "Literature Synthesis on Immersive Learning Design",
      status: "Review program",
      partners: "Leiden University, Daegu National University of Education",
      text: "Systematic reviews of scenario-based learning in VR and eye-tracking-based assessment in VR."
    },
    {
      title: "Generative-AI-Empowered Immersive Learning",
      status: "Ongoing",
      partners: "Enuma and UA departments",
      text: "Design of GenAI agents in virtual learning environments, including the ongoing GEAR-UP project."
    },
    {
      title: "Engineering Education XR Design",
      status: "Partnered",
      partners: "Dr. Siyuan Song's Lab, UA College of Engineering",
      text: "Immersive VR simulation-based learning for engineering education and safety training."
    }
  ];

  const labMemberNames = ["Awoyemi", "Abu", "Uddin", "Ghooreian", "Amayou", "Searight", "Ogunniran", "Olowolafe"];
  const publicationTags = ["All", "XR", "GenAI", "Analytics", "Game-Based", "STEM", "Teacher Ed", "Review"];
  const advisingStudents = [
    // Display order runs clockwise around the network, keeping frequent collaborators adjacent.
    { surname: "Abu", label: "Stephen Abu", pattern: /\bAbu,\s*S\b/ },
    { surname: "Awoyemi", label: "David Awoyemi", pattern: /\bAwoyemi\b/ },
    { surname: "Olowolafe", label: "Samuel Olowolafe", pattern: /\bOlowolafe\b/ },
    { surname: "Sharma", label: "Vijesh Sharma", pattern: /\bSharma,\s*V\b/ },
    { surname: "Uddin", label: "Mohi Uddin", pattern: /\bUddin,\s*M\b/ }
  ];
  // Ongoing projects that connect students before anything is published.
  const advisingProjects = [
    { title: "Ongoing project", students: ["Olowolafe", "Sharma"] }
  ];
  const advisingAggregateFallback = {
    currentAdvisees: 5
  };
  const PUBLICATION_COLLAPSED_LIMIT = 12;
  const BOOK_CHAPTER_COLLAPSED_LIMIT = 4;
  const journalCoverProfiles = [
    { terms: ["techtrends"], image: "assets/img/journal-covers/techtrends.jpg" },
    { terms: ["educational technology research and development"], image: "assets/img/journal-covers/etrd.jpg" },
    { terms: ["education and information technologies"], image: "assets/img/journal-covers/eait.jpg" },
    { terms: ["journal of computing in higher education"], image: "assets/img/journal-covers/jche.jpg" },
    { terms: ["virtual reality"], image: "assets/img/journal-covers/virtual-reality.jpg" },
    { terms: ["metacognition and learning"], image: "assets/img/journal-covers/metacognition-and-learning.jpg" },
    { terms: ["international journal of technology and design education"], image: "assets/img/journal-covers/ijtde.jpg" },
    { terms: ["behaviour & information technology"], image: "assets/img/journal-covers/bit.jpg" },
    { terms: ["disability and rehabilitation: assistive technology"], image: "assets/img/journal-covers/drat.jpg" },
    { terms: ["international journal of mathematical education in science and technology"], image: "assets/img/journal-covers/ijmest.jpg" },
    { terms: ["international journal of science education"], image: "assets/img/journal-covers/ijse.jpg" },
    { terms: ["international journal of educational research"], image: "assets/img/journal-covers/ijer.jpg" },
    { terms: ["assessing writing"], image: "assets/img/journal-covers/assessing-writing.jpg" },
    { terms: ["internet and higher education"], image: "assets/img/journal-covers/internet-and-higher-education.jpg" },
    { terms: ["international journal of disaster risk reduction"], image: "assets/img/journal-covers/ijdrr.jpg" },
    { terms: ["computers & education: artificial intelligence", "computers and education: artificial intelligence"], image: "assets/img/journal-covers/caeai.jpg" },
    { terms: ["british journal of educational technology"], image: "assets/img/journal-covers/bjet.jpg" },
    { terms: ["journal of computer assisted learning"], image: "assets/img/journal-covers/jcal.jpg" },
    { terms: ["journal of research in science teaching"], image: "assets/img/journal-covers/jrst.jpg" },
    { terms: ["journal of educational computing research"], image: "assets/img/journal-covers/jecr.jpg" },
    { terms: ["journal for the education of the gifted"], image: "assets/img/journal-covers/jeg.jpg" },
    { terms: ["journal of special education technology"], image: "assets/img/journal-covers/jset.jpg" },
    { terms: ["journal of educational data mining"], image: "assets/img/journal-covers/jedm.jpg" },
    { terms: ["international journal of interactive multimedia and artificial intelligence"], image: "assets/img/journal-covers/ijimai.jpg" },
    { terms: ["journal of research on technology in education"], image: "assets/img/journal-covers/jrte-official.jpg" },
    { terms: ["computers and education: x reality", "computers & education: x reality"], image: "assets/img/journal-covers/cexr.webp" },
    { terms: ["interactive learning environment"], image: "assets/img/journal-covers/ile.webp" },
    { terms: ["educational psychology review"], image: "assets/img/journal-covers/educational-psychology-review.webp" },
    { terms: ["education sciences"], image: "assets/img/journal-covers/educationsciences.png" },
    { terms: ["educational research review"], image: "assets/img/journal-covers/educational-research-review.jpg" },
    { terms: ["teaching and teacher education"], image: "assets/img/journal-covers/tate.jpg" },
    { terms: ["computer applications in engineering education"], image: "assets/img/journal-covers/caee.jpeg" },
    { terms: ["innovations in education and teaching international", "innovation in education and teaching international"], image: "assets/img/journal-covers/IETI.jpg" },
    { terms: ["simulation & gaming"], image: "assets/img/journal-covers/simulationgaming.png" },
    { terms: ["smart learning environments"], image: "assets/img/journal-covers/SLE.jpeg" },
    { terms: ["online learning journal", "online learning"], image: "assets/img/journal-covers/olj.webp" },
    { terms: ["journal of safety research"], image: "assets/img/journal-covers/JSR.jpeg" },
    { terms: ["journal of applied instructional design"], image: "assets/img/journal-covers/jaid.webp" },
    { terms: ["educational technology & society", "journal of educational technology & society"], image: "assets/img/journal-covers/ets.jpg" },
    { terms: ["ethics and behavior", "ethics & behavior"], image: "assets/img/journal-covers/ethics-and-behavior.jpg" },
    { terms: ["cogent education"], image: "assets/img/journal-covers/cogenteducation.jpg" },
    { terms: ["ai & ethics"], image: "assets/img/journal-covers/ai-and-ethics.webp" },
    { terms: ["ai & society"], image: "assets/img/journal-covers/ai-and-society.webp" },
    { terms: ["behaviormetrika"], image: "assets/img/journal-covers/behaviormetrika.webp" },
    { terms: ["zdm"], image: "assets/img/journal-covers/zdm.jpg" },
    { terms: ["computers & education"], image: "assets/img/journal-covers/computers-education.jpg" },
    { terms: ["journal of autism and developmental disorders"], label: "Journal of Autism and Developmental Disorders" },
    { terms: ["technology, knowledge, and learning"], label: "Technology, Knowledge, and Learning" },
    { terms: ["international journal of educational technology in higher education"], label: "Educational Technology in Higher Education" },
    { terms: ["journal of learning analytics"], label: "Journal of Learning Analytics" },
    { terms: ["research in learning technology"], label: "Research in Learning Technology" }
  ];
  let activePublicationTag = "All";
  let activePublicationSearch = "";
  let activePublicationAuthor = "All";
  let publicationsExpanded = false;
  let bookChaptersExpanded = false;
  let scholarAnalytics = scholarFallback;
  const publicationActionStore = new Map();

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function escapeRegExp(value) {
    return String(value || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function normalizeJournalName(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/â€“|â€”/g, "-")
      .replace(/\s+/g, " ")
      .trim();
  }

  function journalCoverProfile(pub) {
    const venue = normalizeJournalName(pub.venue);
    return journalCoverProfiles.find((profile) => profile.terms.some((term) => venue.includes(term))) || null;
  }

  // Paper-specific thumbnails, used instead of the journal cover. Keyed by exact title.
  const publicationThumbProfiles = {
    "A systematic review of learning analytics for feedback support in K–12 settings": {
      image: "assets/img/publication-thumbs/la-feedback-k12-review.png",
      alt: "Graphic for this paper: a bar chart beside lines of text inside a speech bubble"
    }
  };

  function journalThumbnail(pub, size = "card") {
    const paperThumb = publicationThumbProfiles[pub.title];
    if (paperThumb) {
      return `
        <div class="publication-thumbnail publication-thumbnail-${size}">
          <img src="${escapeHtml(paperThumb.image)}" alt="${escapeHtml(paperThumb.alt)}" loading="lazy" decoding="async">
        </div>
      `;
    }
    const profile = journalCoverProfile(pub);
    const isBookChapter = pub.type === "Book Chapter";
    const venue = String(pub.bookTitle || pub.venue || (isBookChapter ? "Scholarly Book" : "Scholarly Journal")).replace(/,\s*\d.*$/, "").trim();
    const label = profile?.label || venue;
    if (profile?.image) {
      return `
        <div class="publication-thumbnail publication-thumbnail-${size}">
          <img src="${escapeHtml(profile.image)}" alt="${escapeHtml(`${label} journal cover`)}" loading="lazy" decoding="async">
        </div>
      `;
    }
    return `
      <div class="publication-thumbnail publication-thumbnail-${size} publication-thumbnail-fallback" aria-label="${escapeHtml(`${label} ${isBookChapter ? "book chapter" : "journal"} thumbnail`)}">
        <span>${isBookChapter ? "Chapter" : "Journal"}</span>
        <strong>${escapeHtml(label)}</strong>
        <i aria-hidden="true"></i>
      </div>
    `;
  }

  function formatNumber(value) {
    return new Intl.NumberFormat("en-US").format(value);
  }

  function extractYear(value) {
    const match = String(value || "").match(/\b(20\d{2}|19\d{2})\b/);
    return match ? match[1] : "";
  }

  function renderStats() {
    const band = $("[data-stats-band]");
    if (!band) return;
    const stats = siteData.stats || [];
    const researchMentees = (siteData.mentoringMetrics || []).find((item) => item.label.includes("research mentees"));
    const cells = [
      { value: stats[0]?.value ?? "—", label: stats[0]?.label || "Journal articles" },
      { value: siteData.grantPortfolio ? `$${formatNumber(siteData.grantPortfolio.fundedTotal)}` : "—", label: "Funded research support" },
      { value: researchMentees?.value ?? "—", label: "Research mentees" },
      { value: "4", label: "Collaboration tracks" }
    ];
    band.innerHTML = cells.map((item) => statCell(item.value, item.label)).join("");
  }

  function statCell(value, label) {
    return `<div class="stat-cell"><strong data-counter="${escapeHtml(value)}">${escapeHtml(value)}</strong><span>${escapeHtml(label)}</span></div>`;
  }

  function renderResearch() {
    $("[data-research-grid]").innerHTML = researchAreas.map((area, index) => `
      <article class="research-card reveal">
        <img src="${area.image}" width="1000" height="625" alt="${escapeHtml(area.alt)}" loading="lazy">
        <div>
          <span class="number">${String(index + 1).padStart(2, "0")}</span>
          <h3>${escapeHtml(area.title)}</h3>
          <p>${escapeHtml(area.text)}</p>
        </div>
      </article>
    `).join("");
  }

  function renderPeople() {
    $("[data-people]").innerHTML = people.map((group) => `
      <section class="people-group reveal${group.current ? "" : " is-former"}" aria-label="${escapeHtml(group.group)}">
        <div class="people-group-heading">
          <h3>${escapeHtml(group.group)}</h3>
          <span>${group.items.length} ${group.items.length === 1 ? "person" : "people"}</span>
        </div>
        <div class="people-grid">
          ${group.items.map((person) => personCard(person)).join("")}
        </div>
      </section>
    `).join("");
  }

  function renderAdvisingImpact() {
    const mountChart = $("[data-advising-chart]");
    if (!mountChart) return;

    const metrics = advisingMetrics();
    mountChart.innerHTML = `
      <div class="advising-chart-header">
        <div>
          <h3>Research keyword network</h3>
          <p>Dr. Moon at the center, each current student around him, and the research keywords drawn from their stated interests and co-authored work. Keywords shared by several students sit between them. Hover or tap a student or keyword to trace the connections.</p>
        </div>
        <div class="advising-legend" aria-label="Network legend">
          <span><i class="legend-solo"></i> Individual focus</span>
          <span><i class="legend-shared"></i> Shared across students</span>
          <span><i class="legend-project"></i> Ongoing project</span>
        </div>
      </div>
      <div class="pubnet-shell" data-pubnet></div>
    `;
    advisingNetworkState.metrics = metrics;
    drawPublicationNetwork();
  }

  const advisingNetworkState = { metrics: null, width: 0, bound: false };

  // Research keywords matched against each student's co-authored titles/tags and profile interests.
  const advisingKeywords = [
    { label: "Virtual reality & XR", pattern: /virtual reality|\bVR\b|extended reality|immersive|\bXR\b/i, chips: ["vr simulation", "xr"] },
    { label: "Safety training", pattern: /safety training/i },
    { label: "Learning analytics", pattern: /learning analytics|behavioral data|machine learning|microgenetic|analytics/i, chips: ["learning analytics"] },
    { label: "Adaptive learning", pattern: /adaptive/i, chips: ["adaptive learning"] },
    { label: "Workforce development", pattern: /workforce/i, chips: ["workforce development"] },
    { label: "Generative AI", pattern: /generative ai|genai|conversational ai|ai-mediated|ai-enhanced/i, chips: ["genai"] },
    { label: "AI in education", pattern: /\bAI\b|artificial intelligence/, chips: ["ai"] },
    { label: "AI ethics", pattern: /ethic/i },
    { label: "Game-based learning", pattern: /game/i, chips: ["game-based"] },
    { label: "Engineering education", pattern: /engineering|construction/i },
    { label: "STEM & math education", pattern: /\bSTEM\b|science|mathematic/i, chips: ["math education", "stem"] },
    { label: "Teacher education", pattern: /teacher|educators|tpack/i, chips: ["teacher ed"] },
    { label: "Systematic & meta-reviews", pattern: /review|meta-analy/i },
    { label: "Neurodiversity", pattern: /neurodiver/i, chips: ["neurodiversity"] },
    { label: "Equity & social change", pattern: /equity|social change/i },
    { label: "Online & e-learning", pattern: /online learning|e-learning/i, chips: ["online learning", "e-learning"] },
    { label: "Learning theory", pattern: /learning theor/i, chips: ["learning theory"] }
  ];
  const ADVISING_KEYWORDS_PER_STUDENT = 6;

  function normalizedWorkKey(title) {
    return String(title || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 80);
  }

  function advisingMetrics() {
    const records = [
      ...(siteData.publications || []),
      ...(siteData.bookChapters || []),
      ...(siteData.workingPapers || [])
    ];
    const works = new Map();
    records.forEach((record) => {
      const haystack = `${record.authors || ""} ${record.citation || ""}`;
      const students = advisingStudents.filter((student) => student.pattern.test(haystack)).map((student) => student.surname);
      if (!students.length || !record.title) return;
      const key = normalizedWorkKey(record.title);
      const existing = works.get(key);
      if (existing) {
        existing.students = Array.from(new Set([...existing.students, ...students]));
        return;
      }
      works.set(key, { title: record.title, text: `${record.title} ${(record.tags || []).join(" ")}`, students });
    });
    const workList = Array.from(works.values());
    const phds = currentPhdStudents();

    const students = advisingStudents.map((student) => {
      const person = phds.find((candidate) => candidate.name.includes(student.surname)) || {};
      const chips = [...cleanChips(person.chips || []), ...(person.keywords || [])].map((chip) => String(chip).toLowerCase());
      const ownWorks = workList.filter((work) => work.students.includes(student.surname));
      const scored = advisingKeywords.map((keyword) => {
        const fromWorks = ownWorks.filter((work) => keyword.pattern.test(work.text));
        const fromProfile = (keyword.chips || []).some((chip) => chips.includes(chip));
        return { label: keyword.label, score: fromWorks.length + (fromProfile ? 2 : 0), examples: fromWorks.map((work) => work.title) };
      }).filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, ADVISING_KEYWORDS_PER_STUDENT);
      return {
        ...student,
        name: person.name || student.label,
        avatar: person.avatar || "",
        keywords: scored
      };
    });

    const keywordMap = new Map();
    students.forEach((student) => {
      student.keywords.forEach((keyword) => {
        const entry = keywordMap.get(keyword.label) || { label: keyword.label, students: [], examples: [] };
        entry.students.push(student.surname);
        keyword.examples.forEach((title) => { if (!entry.examples.includes(title)) entry.examples.push(title); });
        keywordMap.set(keyword.label, entry);
      });
    });
    const keywords = Array.from(keywordMap.values()).map((entry, index) => ({ ...entry, id: `kw-${index}`, type: "keyword" }));
    const projects = advisingProjects.map((project, index) => ({
      id: `project-${index}`,
      type: "project",
      label: project.title,
      students: project.students,
      examples: []
    }));

    const director = people.flatMap((group) => group.items).find((person) => /director/i.test(person.role || "")) || {};
    return {
      works: workList,
      keywords,
      projects,
      students,
      director: { name: director.name || "Dr. Jewoong Moon", avatar: director.avatar || "" },
      sharedWorks: workList.filter((work) => work.students.length > 1).length,
      underReview: siteData.workingPaperSummary?.submittedOrUnderReview ?? 0,
      currentAdvisees: phds.length || advisingAggregateFallback.currentAdvisees
    };
  }

  function publicationNetworkLayout(metrics, width, height, compact) {
    const cx = width / 2;
    const cy = height / 2;
    const rx = width * (compact ? 0.3 : 0.29);
    const ry = height * (compact ? 0.28 : 0.3);
    const avatarR = compact ? 21 : 27;
    const hubR = compact ? 28 : 36;
    const labelSize = compact ? 11 : 13;
    const pillFont = compact ? 10 : 12;
    const pillH = compact ? 20 : 24;

    const labelRect = (node) => {
      const w = node.label.length * labelSize * 0.62 + 8;
      const top = node.y + node.r + 4;
      const lines = node.sub ? 2 : 1;
      return { x0: node.x - w / 2, x1: node.x + w / 2, y0: top, y1: top + lines * (labelSize + 3) + 2 };
    };
    const hub = {
      isHub: true,
      surname: "Moon",
      label: metrics.director.name,
      name: metrics.director.name,
      avatar: metrics.director.avatar,
      sub: "Advisor",
      x: cx,
      y: cy,
      r: hubR
    };
    const students = metrics.students.map((student, index) => {
      const angle = -Math.PI / 2 + (index / metrics.students.length) * Math.PI * 2;
      const x = cx + Math.cos(angle) * rx;
      const y = cy + Math.sin(angle) * ry;
      const len = Math.hypot(x - cx, y - cy) || 1;
      return { ...student, x, y, ux: (x - cx) / len, uy: (y - cy) / len, r: avatarR };
    });
    const everyone = [hub, ...students];
    everyone.forEach((node) => { node.labelRect = labelRect(node); });
    const byName = new Map(students.map((student) => [student.surname, student]));

    const items = [...metrics.keywords, ...metrics.projects];
    const soloTotals = new Map();
    const soloIndex = new Map();
    items.forEach((item) => {
      if (item.students.length === 1) soloTotals.set(item.students[0], (soloTotals.get(item.students[0]) || 0) + 1);
    });
    const nodes = items.map((item) => {
      const linked = item.students.map((name) => byName.get(name)).filter(Boolean);
      const w = item.label.length * pillFont * 0.58 + (compact ? 14 : 20);
      let tx;
      let ty;
      if (linked.length === 1) {
        const owner = linked[0];
        const count = soloTotals.get(owner.surname) || 1;
        const index = soloIndex.get(owner.surname) || 0;
        soloIndex.set(owner.surname, index + 1);
        const spread = Math.min(Math.PI * 0.9, 0.5 * Math.max(count - 1, 0));
        const base = Math.atan2(owner.uy, owner.ux);
        const angle = count > 1 ? base - spread / 2 + (spread * index) / (count - 1) : base;
        const dist = avatarR + (compact ? 58 : 84);
        tx = owner.x + Math.cos(angle) * dist;
        ty = owner.y + Math.sin(angle) * dist;
      } else {
        const mx = linked.reduce((sum, s) => sum + s.x, 0) / linked.length;
        const my = linked.reduce((sum, s) => sum + s.y, 0) / linked.length;
        tx = mx;
        ty = my;
        // Keep shared keywords in the ring between students rather than on top of the hub.
        const minRadius = hubR + (compact ? 52 : 70);
        const dx = tx - cx;
        const dy = (ty - cy) * (rx / ry);
        const dist = Math.hypot(dx, dy);
        if (dist < minRadius) {
          const angle = dist > 1 ? Math.atan2(dy, dx) : -Math.PI / 2;
          tx = cx + Math.cos(angle) * minRadius;
          ty = cy + (Math.sin(angle) * minRadius * ry) / rx;
        }
      }
      return { ...item, linked, w, h: pillH, tx, ty, x: tx, y: ty };
    });

    // Deterministic relaxation: keep pills near their targets without overlapping portraits, names, or each other.
    const pad = 6;
    const rectOf = (node) => ({ x0: node.x - node.w / 2, x1: node.x + node.w / 2, y0: node.y - node.h / 2, y1: node.y + node.h / 2 });
    const pushOut = (node, rect, gap) => {
      const box = rectOf(node);
      const overlapX = Math.min(box.x1, rect.x1 + gap) - Math.max(box.x0, rect.x0 - gap);
      const overlapY = Math.min(box.y1, rect.y1 + gap) - Math.max(box.y0, rect.y0 - gap);
      if (overlapX <= 0 || overlapY <= 0) return;
      if (overlapX < overlapY) node.x += node.x < (rect.x0 + rect.x1) / 2 ? -overlapX : overlapX;
      else node.y += node.y < (rect.y0 + rect.y1) / 2 ? -overlapY : overlapY;
    };
    for (let step = 0; step < 420; step += 1) {
      const spring = step < 260 ? 0.05 : 0;
      nodes.forEach((node) => {
        node.x += (node.tx - node.x) * spring;
        node.y += (node.ty - node.y) * spring;
      });
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const ra = rectOf(a);
          const rb = rectOf(b);
          const overlapX = Math.min(ra.x1, rb.x1) - Math.max(ra.x0, rb.x0) + 6;
          const overlapY = Math.min(ra.y1, rb.y1) - Math.max(ra.y0, rb.y0) + 5;
          if (overlapX > 0 && overlapY > 0) {
            if (overlapX < overlapY) {
              const dir = a.x <= b.x ? -1 : 1;
              a.x += (dir * overlapX) / 2;
              b.x -= (dir * overlapX) / 2;
            } else {
              const dir = a.y <= b.y ? -1 : 1;
              a.y += (dir * overlapY) / 2;
              b.y -= (dir * overlapY) / 2;
            }
          }
        }
        everyone.forEach((person) => {
          pushOut(a, { x0: person.x - person.r, x1: person.x + person.r, y0: person.y - person.r, y1: person.y + person.r }, 8);
          pushOut(a, person.labelRect, 2);
        });
        a.x = Math.min(width - pad - a.w / 2, Math.max(pad + a.w / 2, a.x));
        a.y = Math.min(height - pad - a.h / 2, Math.max(pad + a.h / 2, a.y));
      }
    }
    return { hub, students, nodes, labelSize, pillFont };
  }

  function drawPublicationNetwork() {
    const mount = $("[data-pubnet]");
    const metrics = advisingNetworkState.metrics;
    if (!mount || !metrics) return;
    const width = Math.max(300, Math.round(mount.clientWidth || 960));
    const compact = width < 640;
    advisingNetworkState.width = width;
    bindNetworkResize();
    if (compact) {
      drawKeywordList(mount, metrics);
      return;
    }
    const height = Math.round(Math.min(600, Math.max(480, width * 0.5)));
    const { hub, students, nodes, labelSize, pillFont } = publicationNetworkLayout(metrics, width, height, compact);
    const f = (value) => value.toFixed(1);

    const mentorLines = students.map((student) => `
      <line class="pubnet-advise" data-student="${escapeHtml(student.surname)}" x1="${f(hub.x)}" y1="${f(hub.y)}" x2="${f(student.x)}" y2="${f(student.y)}"></line>
    `).join("");

    const edges = nodes.flatMap((node) => node.linked.map((student) => `
      <line class="pubnet-edge${node.type === "project" ? " is-project" : ""}" data-student="${escapeHtml(student.surname)}" data-work="${node.id}" x1="${f(student.x)}" y1="${f(student.y)}" x2="${f(node.x)}" y2="${f(node.y)}"></line>
    `)).join("");

    const pills = nodes.map((node) => {
      const kind = node.type === "project" ? "is-project" : node.linked.length > 1 ? "is-shared" : "is-solo";
      return `
        <g class="pubnet-keyword ${kind}" tabindex="0" role="button" data-work="${node.id}" data-students="${escapeHtml(node.linked.map((s) => s.surname).join(" "))}"
          aria-label="${escapeHtml(`${node.label}: ${node.linked.map((s) => s.label).join(", ")}`)}">
          <rect x="${f(node.x - node.w / 2)}" y="${f(node.y - node.h / 2)}" width="${f(node.w)}" height="${node.h}" rx="${node.h / 2}"></rect>
          <text x="${f(node.x)}" y="${f(node.y + pillFont * 0.36)}" text-anchor="middle" font-size="${pillFont}">${escapeHtml(node.label)}</text>
        </g>
      `;
    }).join("");

    const personMark = (person, index) => {
      const clipId = `pubnet-clip-${index}`;
      const image = person.avatar
        ? `<image href="${escapeHtml(person.avatar)}" x="${f(person.x - person.r)}" y="${f(person.y - person.r)}" width="${person.r * 2}" height="${person.r * 2}" clip-path="url(#${clipId})" preserveAspectRatio="xMidYMid slice"></image>`
        : `<text class="pubnet-initials" x="${f(person.x)}" y="${f(person.y + 5)}" text-anchor="middle">${escapeHtml(initialsFor(person.name))}</text>`;
      const nameY = person.labelRect.y0 + labelSize;
      return `
        <g class="pubnet-person${person.isHub ? " is-hub" : ""}" data-student="${escapeHtml(person.surname)}" tabindex="0"
          aria-label="${escapeHtml(person.isHub ? `${person.label}, advisor` : `${person.label}: ${(person.keywords || []).map((k) => k.label).join(", ") || "keywords to come"}`)}">
          <clipPath id="${clipId}"><circle cx="${f(person.x)}" cy="${f(person.y)}" r="${person.r}"></circle></clipPath>
          <circle class="pubnet-avatar-bg" cx="${f(person.x)}" cy="${f(person.y)}" r="${person.r}"></circle>
          ${image}
          <circle class="pubnet-ring" cx="${f(person.x)}" cy="${f(person.y)}" r="${person.r + 3}"></circle>
          <text class="pubnet-name" x="${f(person.x)}" y="${f(nameY)}" text-anchor="middle" font-size="${person.isHub ? labelSize + 1 : labelSize}">${escapeHtml(person.label)}</text>
          ${person.sub ? `<text class="pubnet-sub" x="${f(person.x)}" y="${f(nameY + labelSize + 2)}" text-anchor="middle">${escapeHtml(person.sub)}</text>` : ""}
        </g>
      `;
    };

    mount.innerHTML = `
      <svg class="pubnet-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="group" aria-labelledby="pubnet-title">
        <title id="pubnet-title">Research keyword network: Dr. Moon at the center, connected to ${students.length} current students and their research keywords</title>
        <g class="pubnet-advising">${mentorLines}</g>
        <g class="pubnet-edges">${edges}</g>
        <g class="pubnet-people">${students.map((student, index) => personMark(student, index + 1)).join("")}${personMark(hub, 0)}</g>
        <g class="pubnet-keywords">${pills}</g>
      </svg>
      <div class="pubnet-tooltip" role="status" aria-live="polite" hidden></div>
    `;
    bindPublicationNetwork(mount, nodes);
  }

  function drawKeywordList(mount, metrics) {
    const kindFor = (label) => {
      const keyword = metrics.keywords.find((item) => item.label === label);
      return keyword && keyword.students.length > 1 ? "is-shared" : "is-solo";
    };
    const avatar = (person) => person.avatar
      ? `<img src="${escapeHtml(person.avatar)}" width="44" height="44" alt="" loading="lazy">`
      : `<span>${escapeHtml(initialsFor(person.name))}</span>`;
    mount.innerHTML = `
      <div class="kwlist">
        <div class="kwlist-hub">
          <span class="kwlist-avatar is-hub">${avatar(metrics.director)}</span>
          <span><strong>${escapeHtml(metrics.director.name)}</strong><small>Advisor</small></span>
        </div>
        <ul class="kwlist-students">
          ${metrics.students.map((student) => {
            const projects = metrics.projects.filter((project) => project.students.includes(student.surname));
            const chips = [
              ...student.keywords.map((keyword) => `<li class="kwlist-chip ${kindFor(keyword.label)}">${escapeHtml(keyword.label)}</li>`),
              ...projects.map((project) => {
                const partners = project.students.filter((name) => name !== student.surname)
                  .map((name) => (metrics.students.find((item) => item.surname === name) || {}).label).filter(Boolean);
                return `<li class="kwlist-chip is-project">${escapeHtml(project.label)}${partners.length ? ` · with ${escapeHtml(partners.join(", "))}` : ""}</li>`;
              })
            ];
            return `
              <li class="kwlist-student">
                <span class="kwlist-avatar">${avatar(student)}</span>
                <div>
                  <strong>${escapeHtml(student.label)}</strong>
                  <ul class="kwlist-chips">${chips.join("") || `<li class="kwlist-chip is-solo">Keywords to come</li>`}</ul>
                </div>
              </li>
            `;
          }).join("")}
        </ul>
      </div>
    `;
  }

  function bindNetworkResize() {
    if (!advisingNetworkState.bound) {
      advisingNetworkState.bound = true;
      let timer;
      window.addEventListener("resize", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          const current = $("[data-pubnet]");
          if (current && Math.abs(current.clientWidth - advisingNetworkState.width) > 24) drawPublicationNetwork();
        }, 180);
      });
    }
  }

  function bindPublicationNetwork(mount, nodes) {
    const svg = mount.querySelector("svg");
    const tooltip = mount.querySelector(".pubnet-tooltip");
    const byId = new Map(nodes.map((node) => [node.id, node]));
    const light = (selector) => svg.querySelectorAll(selector).forEach((el) => el.classList.add("is-lit"));

    const clear = () => {
      svg.classList.remove("is-focusing");
      svg.querySelectorAll(".is-lit").forEach((el) => el.classList.remove("is-lit"));
      tooltip.hidden = true;
    };
    const lightPerson = (surname) => {
      clear();
      svg.classList.add("is-focusing");
      light(`.pubnet-person[data-student="Moon"]`);
      if (surname === "Moon") {
        light(".pubnet-person, .pubnet-advise");
        return;
      }
      light(`[data-student="${surname}"]`);
      svg.querySelectorAll(".pubnet-keyword").forEach((el) => {
        if (el.dataset.students.split(" ").includes(surname)) el.classList.add("is-lit");
      });
    };
    const lightKeyword = (el) => {
      const node = byId.get(el.dataset.work);
      if (!node) return;
      clear();
      svg.classList.add("is-focusing");
      el.classList.add("is-lit");
      light(`.pubnet-edge[data-work="${node.id}"]`);
      light(`.pubnet-person[data-student="Moon"]`);
      node.linked.forEach((student) => {
        light(`.pubnet-person[data-student="${student.surname}"]`);
        light(`.pubnet-advise[data-student="${student.surname}"]`);
      });
      const examples = (node.examples || []).slice(0, 2);
      tooltip.innerHTML = `
        <strong>${escapeHtml(node.label)}</strong>
        ${examples.map((title) => `<span>${escapeHtml(title)}</span>`).join("")}
        <em>${escapeHtml(node.linked.map((s) => s.label).join(" · "))}</em>
      `;
      tooltip.hidden = false;
      const scale = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width || 1;
      const left = node.x * scale;
      const top = node.y * scale;
      const shellWidth = mount.clientWidth;
      const tipWidth = Math.min(320, shellWidth - 16);
      tooltip.style.width = `${tipWidth}px`;
      tooltip.style.left = `${Math.min(Math.max(8, left - tipWidth / 2), shellWidth - tipWidth - 8)}px`;
      const below = top + (node.h / 2) * scale + 10;
      tooltip.style.top = `${below}px`;
      if (below + tooltip.offsetHeight > mount.clientHeight) {
        tooltip.style.top = `${Math.max(4, top - (node.h / 2) * scale - 10 - tooltip.offsetHeight)}px`;
      }
    };

    svg.querySelectorAll(".pubnet-keyword").forEach((el) => {
      el.addEventListener("mouseenter", () => lightKeyword(el));
      el.addEventListener("focus", () => lightKeyword(el));
      el.addEventListener("click", () => lightKeyword(el));
      el.addEventListener("mouseleave", clear);
      el.addEventListener("blur", clear);
    });
    svg.querySelectorAll(".pubnet-person").forEach((el) => {
      el.addEventListener("mouseenter", () => lightPerson(el.dataset.student));
      el.addEventListener("focus", () => lightPerson(el.dataset.student));
      el.addEventListener("mouseleave", clear);
      el.addEventListener("blur", clear);
    });
  }

  function currentPhdStudents() {
    return people
      .filter((group) => group.current)
      .flatMap((group) => group.items)
      .filter((person) => !/director/i.test(person.role || ""));
  }

  function personCard(person) {
    const chips = cleanChips(person.chips);
    return `
      <article class="person-card">
        ${personAvatar(person)}
        <div class="person-card-body">
          <h4>${escapeHtml(person.name)}</h4>
          <p class="person-role">${escapeHtml(person.role)}</p>
          <div class="chips">${chips.map((chip) => `<span class="chip">${escapeHtml(chip)}</span>`).join("")}</div>
          <p>${escapeHtml(person.bio)}</p>
        </div>
      </article>
    `;
  }

  function personAvatar(person) {
    if (person.avatar) {
      return `
        <div class="person-avatar is-photo">
          <img src="${escapeHtml(person.avatar)}" width="240" height="240" alt="Portrait of ${escapeHtml(person.name)}" loading="lazy">
        </div>
      `;
    }
    return `
      <div class="person-avatar is-monogram" aria-label="${escapeHtml(person.name)}">
        <span>${escapeHtml(initialsFor(person.name))}</span>
      </div>
    `;
  }

  function initialsFor(name) {
    const cleaned = String(name || "")
      .replace(/\bDr\.\s*/gi, "")
      .replace(/["']/g, "")
      .trim();
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (!parts.length) return "AD";
    const first = parts[0][0] || "";
    const last = (parts.length > 1 ? parts[parts.length - 1][0] : parts[0][1]) || "";
    return `${first}${last}`.toUpperCase();
  }

  function cleanChips(chips) {
    return (chips || [])
      .map((chip) => String(chip || "").trim())
      .filter((chip) => chip && !/[^\x20-\x7E]/.test(chip))
      .slice(0, 4);
  }

  function isLabCollaboration(pub) {
    return labMemberNames.some((name) => String(pub.authors || "").includes(name)) || String(pub.note || "").toLowerCase().includes("mentored");
  }

  function renderPublicationFilters() {
    const allPublications = siteData.publications || [];
    const authorOptions = publicationAuthorOptions();
    $("[data-publication-filters]").innerHTML = `
      <div class="publication-filter-row" aria-label="Publication topic filters">
        ${publicationTags.map((tag) => `
          <button class="filter-button ${tag === activePublicationTag ? "is-active" : ""}" type="button" data-tag="${escapeHtml(tag)}" aria-pressed="${tag === activePublicationTag}">
            <span>${escapeHtml(tag)}</span>
            <em>${tag === "All" ? allPublications.length : allPublications.filter((pub) => (pub.tags || []).includes(tag)).length}</em>
          </button>
        `).join("")}
      </div>
      <div class="publication-tools">
        <label class="publication-search">
          <span>Search publications</span>
          <input type="search" data-publication-search value="${escapeHtml(activePublicationSearch)}" placeholder="Title or author">
        </label>
        <label class="publication-author-filter">
          <span>Lab author</span>
          <select data-publication-author>
            ${authorOptions.map((option) => `<option value="${escapeHtml(option.value)}" ${option.value === activePublicationAuthor ? "selected" : ""}>${escapeHtml(option.label)}</option>`).join("")}
          </select>
        </label>
      </div>
    `;
    $$("[data-tag]").forEach((button) => {
      button.addEventListener("click", () => {
        activePublicationTag = button.dataset.tag;
        publicationsExpanded = false;
        renderPublicationFilters();
        renderPublications();
      });
    });
    const search = $("[data-publication-search]");
    if (search) {
      search.addEventListener("input", debounce((event) => {
        activePublicationSearch = event.target.value.trim();
        publicationsExpanded = false;
        renderPublications();
      }, 180));
    }
    const author = $("[data-publication-author]");
    if (author) {
      author.addEventListener("change", (event) => {
        activePublicationAuthor = event.target.value;
        publicationsExpanded = false;
        renderPublications();
      });
    }
  }

  function filteredPublications() {
    const needle = activePublicationSearch.toLowerCase();
    return (siteData.publications || []).filter((pub) => {
      const matchesTag = activePublicationTag === "All" || (pub.tags || []).includes(activePublicationTag);
      const haystack = `${pub.title || ""} ${pub.authors || ""} ${pub.venue || ""}`.toLowerCase();
      const matchesSearch = !needle || haystack.includes(needle);
      const matchesAuthor = activePublicationAuthor === "All" || new RegExp(`\\b${escapeRegExp(activePublicationAuthor)}\\b`, "i").test(pub.authors || "");
      return matchesTag && matchesSearch && matchesAuthor;
    });
  }

  function renderPublications() {
    publicationActionStore.clear();
    const publications = filteredPublications();
    const featured = publications.filter(isLabCollaboration).slice(0, 6);
    const visiblePublications = publicationsExpanded ? publications : publications.slice(0, PUBLICATION_COLLAPSED_LIMIT);
    const hasOverflow = publications.length > PUBLICATION_COLLAPSED_LIMIT;
    const listMount = $("[data-publication-list]");
    $("[data-featured-publications]").innerHTML = featured.map((pub) => publicationCard(pub)).join("");
    listMount.innerHTML = `
      <div class="publication-list-meta">
        <p>${escapeHtml(publicationListSummary(visiblePublications.length, publications.length))}</p>
        ${hasOverflow ? `
          <button class="publication-toggle" type="button" aria-expanded="${publicationsExpanded}" data-publication-toggle>
            ${publicationsExpanded ? "Show fewer" : `Show all (${publications.length})`}
          </button>
        ` : ""}
      </div>
      <div class="publication-list-rows">
        ${visiblePublications.map((pub) => `
          <article class="publication-row">
            ${journalThumbnail(pub, "row")}
            <div>
              <strong class="publication-row-year">${escapeHtml(pub.year || pub.status || "")}</strong>
              <h3>${escapeHtml(pub.title)}</h3>
              <p>${escapeHtml(pub.authors)}</p>
              ${publicationCopyActions(pub)}
              <p>${escapeHtml(pub.venue)}${pub.status ? ` · ${escapeHtml(pub.status)}` : ""}</p>
            </div>
            <div class="chips">${(pub.tags || []).slice(0, 3).map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("")}</div>
          </article>
        `).join("")}
      </div>
    `;
    const toggle = $("[data-publication-toggle]", listMount);
    if (toggle) {
      toggle.addEventListener("click", () => {
        publicationsExpanded = !publicationsExpanded;
        renderPublications();
      });
    }
    renderBookChapters();
    setupPublicationCopyButtons();
  }

  function renderBookChapters() {
    const mount = $("[data-book-chapter-list]");
    if (!mount) return;
    const chapters = siteData.bookChapters || [];
    if (!chapters.length) {
      mount.innerHTML = "";
      return;
    }
    const visible = bookChaptersExpanded
      ? chapters
      : chapters.slice(0, BOOK_CHAPTER_COLLAPSED_LIMIT);
    const hasOverflow = chapters.length > BOOK_CHAPTER_COLLAPSED_LIMIT;

    mount.innerHTML = `
      <div class="publication-list-meta">
        <div>
          <span class="section-kicker">Scholarly chapters</span>
          <h3>Book chapters</h3>
          <p>Showing ${visible.length} of ${chapters.length} chapters from the current CV.</p>
        </div>
        ${hasOverflow ? `<button class="publication-toggle" type="button" aria-expanded="${bookChaptersExpanded}" data-book-chapter-toggle>${bookChaptersExpanded ? "Show fewer" : `Show all (${chapters.length})`}</button>` : ""}
      </div>
      <div class="publication-list-rows">
        ${visible.map((chapter) => `
          <article class="publication-row">
            ${journalThumbnail(chapter, "row")}
            <div>
              <strong class="publication-row-year">${escapeHtml(chapter.year || chapter.status || "")}</strong>
              <h3>${escapeHtml(chapter.title || "Book chapter")}</h3>
              <p>${escapeHtml(chapter.authors || "")}</p>
              ${publicationCopyActions(chapter)}
              <p>${escapeHtml(chapter.venue || "")}${chapter.status ? ` · ${escapeHtml(chapter.status)}` : ""}</p>
            </div>
            <div class="chips"><span class="chip">Book Chapter</span>${(chapter.tags || []).slice(0, 2).map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("")}</div>
          </article>
        `).join("")}
      </div>
    `;
    $("[data-book-chapter-toggle]", mount)?.addEventListener("click", () => {
      bookChaptersExpanded = !bookChaptersExpanded;
      renderBookChapters();
      setupPublicationCopyButtons(mount);
    });
  }

  function publicationListSummary(visibleCount, totalCount) {
    if (!totalCount) return "No publications match this filter.";
    if (visibleCount === totalCount) return `Showing all ${totalCount} publication${totalCount === 1 ? "" : "s"}.`;
    return `Showing ${visibleCount} of ${totalCount} publications.`;
  }

  function publicationCard(pub) {
    return `
      <article class="publication-card reveal">
        ${journalThumbnail(pub, "card")}
        <div class="publication-card-body">
          <span class="year">${escapeHtml(pub.year || "")}${pub.status ? `${pub.year ? " · " : ""}${escapeHtml(pub.status)}` : ""}</span>
          <h3>${escapeHtml(pub.title)}</h3>
          <p>${escapeHtml(pub.authors)}</p>
          <p class="publication-venue">${escapeHtml(pub.venue)}</p>
          <div class="chips">${(pub.tags || []).slice(0, 4).map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("")}</div>
          ${publicationCopyActions(pub)}
        </div>
      </article>
    `;
  }

  function publicationAuthorOptions() {
    const surnames = people
      .flatMap((group) => group.items)
      .map((person) => person.name.replace(/^Dr\.\s*/i, "").split(/\s+/).filter(Boolean).pop())
      .filter(Boolean);
    return [
      { value: "All", label: "All lab authors" },
      ...Array.from(new Set(surnames)).map((surname) => ({ value: surname, label: surname }))
    ];
  }

  function publicationCopyActions(pub) {
    const key = `pub-${publicationActionStore.size}`;
    publicationActionStore.set(key, pub);
    const link = validPublicationUrl(pub.link);
    const linkLabel = /doi\.org/i.test(link) ? "DOI ↗" : "Source ↗";
    return `
      <div class="publication-actions" aria-label="Citation and source links">
        ${link ? `<a class="publication-link" href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer">${linkLabel}</a>` : ""}
        <button class="cite-button" type="button" data-pub-action="${key}" data-format="apa">Cite &#10697;</button>
        <button class="cite-button" type="button" data-pub-action="${key}" data-format="bibtex">BibTeX</button>
      </div>
    `;
  }

  function setupPublicationCopyButtons(scope = document) {
    $$("[data-pub-action]", scope).forEach((button) => {
      button.addEventListener("click", async () => {
        const pub = publicationActionStore.get(button.dataset.pubAction);
        if (!pub) return;
        const format = button.dataset.format === "bibtex" ? "bibtex" : "apa";
        const text = format === "bibtex" ? formatBibTex(pub) : formatApaCitation(pub);
        const copied = await copyText(text);
        const original = button.textContent;
        button.textContent = copied ? "Copied" : "Copy failed";
        button.disabled = true;
        setTimeout(() => {
          button.textContent = original;
          button.disabled = false;
        }, 1300);
      });
    });
  }

  function formatApaCitation(pub) {
    const authors = String(pub.authors || "Author unknown").trim();
    const inPress = !pub.year && /in press/i.test(pub.status || "");
    const year = inPress ? "in press" : String(pub.year || "n.d.").trim();
    const title = sentenceWithPeriod(pub.title || "Untitled work");
    const venue = sentenceWithPeriod(pub.venue || "");
    const status = pub.status && pub.status !== "Published" && !inPress ? ` ${sentenceWithPeriod(pub.status)}` : "";
    return `${authors} (${year}). ${title} ${venue}${status}`.replace(/\s+/g, " ").trim();
  }

  function formatBibTex(pub) {
    const year = String(pub.year || "n.d.").replace(/[^0-9a-z]/gi, "") || "nd";
    const firstAuthor = String(pub.authors || "Moon").split(",")[0].replace(/[^a-z0-9]/gi, "") || "Moon";
    const firstTitleWord = String(pub.title || "work").split(/\s+/)[0].replace(/[^a-z0-9]/gi, "") || "work";
    const key = `${firstAuthor}${year}${firstTitleWord}`;
    const isBookChapter = pub.type === "Book Chapter";
    return [
      `@${isBookChapter ? "incollection" : "article"}{${key},`,
      `  author = {${escapeBibTex(pub.authors || "")}},`,
      `  title = {${escapeBibTex(pub.title || "")}},`,
      `  ${isBookChapter ? "booktitle" : "journal"} = {${escapeBibTex(pub.bookTitle || pub.venue || "")}},`,
      ...(isBookChapter && pub.publisher ? [`  publisher = {${escapeBibTex(pub.publisher)}},`] : []),
      `  year = {${escapeBibTex(pub.year || "")}},`,
      `  note = {${escapeBibTex(pub.status || pub.note || "")}}`,
      "}"
    ].join("\n");
  }

  async function copyText(text) {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to the textarea copy path.
      }
    }
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    textarea.remove();
    return copied;
  }

  function sentenceWithPeriod(value) {
    const text = String(value || "").trim();
    if (!text) return "";
    return /[.!?]$/.test(text) ? text : `${text}.`;
  }

  function escapeBibTex(value) {
    return String(value || "")
      .replace(/[{}]/g, "")
      .replaceAll("&", "\\&");
  }

  function validPublicationUrl(value) {
    const trimmed = String(value || "").trim();
    if (!trimmed) return "";
    try {
      const url = new URL(trimmed);
      return url.protocol === "http:" || url.protocol === "https:" ? trimmed : "";
    } catch {
      return "";
    }
  }

  function renderTalks() {
    const talks = siteData.talks || [];
    const mount = $("[data-talks]");
    if (!mount) return;
    mount.innerHTML = talks.map((talk, index) => `
      <article class="talk-card reveal">
        <span>${String(index + 1).padStart(2, "0")}</span>
        <div>
          <h3>${escapeHtml(talk.title)}</h3>
          <p>${escapeHtml(talk.meta)}</p>
        </div>
      </article>
    `).join("");
  }

  function renderNewsAndHonors() {
    const newsMount = $("[data-news]");
    const honorsMount = $("[data-honors]");
    if (newsMount) {
      const items = (siteData.news || [])
        .slice()
        .sort((a, b) => String(b.date).localeCompare(String(a.date)))
        .slice(0, 8);
      newsMount.innerHTML = `
        <h3>News & Updates</h3>
        ${items.map((item) => `
          <article class="news-item">
            <time>${escapeHtml(item.date)}</time>
            <span class="chip">${escapeHtml(item.type)}</span>
            <p>${escapeHtml(item.text)}</p>
          </article>
        `).join("")}
      `;
    }
    if (honorsMount) {
      honorsMount.innerHTML = `
        <h3>Honors & Awards</h3>
        ${(siteData.honors || []).slice(0, 8).map((honor) => {
          const year = extractYear(honor);
          return `
            <article class="honor-item">
              <strong>${escapeHtml(year || "Award")}</strong>
              <p>${escapeHtml(honor)}</p>
            </article>
          `;
        }).join("")}
      `;
    }
  }

  function renderResearchImpact() {
    const statsMount = $("[data-impact-stats]");
    const chartMount = $("[data-impact-chart]");
    if (!statsMount || !chartMount) return;
    const summary = scholarAnalytics.summary || scholarFallback.summary;
    const annual = (scholarAnalytics.annualCitations || scholarFallback.annualCitations).filter((item) => Number(item.year) > 0);
    statsMount.innerHTML = [
      { value: summary.totalCitations || scholarFallback.summary.totalCitations, label: "Total citations" },
      { value: summary.hIndex || scholarFallback.summary.hIndex, label: "h-index" },
      { value: summary.i10Index || scholarFallback.summary.i10Index, label: "i10-index" }
    ].map((item) => `
      <a class="impact-stat" href="${verifiedLinks.scholar}" target="_blank" rel="noopener noreferrer">
        <strong data-counter="${item.value}">${formatNumber(item.value)}</strong>
        <span>${escapeHtml(item.label)}</span>
        <small>${escapeHtml(summary.sinceLabel || scholarFallback.summary.sinceLabel)}</small>
      </a>
    `).join("");

    chartMount.innerHTML = `
      <div class="impact-chart-card">
        <div>
          <h3>Citations by year</h3>
          <p>Google Scholar analytics snapshot.</p>
        </div>
        ${barChart(annual, "citations")}
      </div>
      <div class="impact-chart-card">
        <div>
          <h3>Publications by year</h3>
          <p>Computed from the synced CV publication records.</p>
        </div>
        ${barChart(publicationsByYear(), "publications")}
      </div>
    `;
  }

  function barChart(rows, valueKey) {
    const cleanRows = rows.filter((row) => Number(row[valueKey]) >= 0);
    const max = Math.max(...cleanRows.map((row) => Number(row[valueKey])), 1);
    return `
      <div class="mini-bars" role="img" aria-label="${escapeHtml(valueKey)} by year">
        ${cleanRows.map((row) => {
          const value = Number(row[valueKey]) || 0;
          const height = Math.max(7, Math.round((value / max) * 100));
          return `
            <div class="mini-bar">
              <span style="height:${height}%"><em>${formatNumber(value)}</em></span>
              <small>${escapeHtml(row.year)}</small>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function publicationsByYear() {
    const counts = new Map();
    (siteData.publications || []).forEach((pub) => {
      const year = Number(pub.year);
      if (!year) return;
      counts.set(year, (counts.get(year) || 0) + 1);
    });
    return Array.from(counts.entries())
      .sort((a, b) => a[0] - b[0])
      .slice(-8)
      .map(([year, publications]) => ({ year, publications }));
  }

  function renderOpenScience() {
    const mount = $("[data-open-science]");
    if (!mount) return;
    mount.innerHTML = openScienceItems.map((item) => `
      <article class="open-card reveal">
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.text)}</p>
        ${item.href ? `<a href="${escapeHtml(item.href)}" target="_blank" rel="noopener noreferrer">Open profile</a>` : `<span>No verified public URL yet</span>`}
      </article>
    `).join("");
  }

  function renderGlobalCollaborations() {
    const listMount = $("[data-global-partners]");
    if (listMount) {
      listMount.innerHTML = `
        <h3>Partner list</h3>
        <p><strong>Home node:</strong> ${escapeHtml(homeCollaborator.name)} (${escapeHtml(homeCollaborator.place)})</p>
        <ul>
          ${globalCollaborators.map((partner) => `<li><strong>${escapeHtml(partner.name)}</strong><span>${escapeHtml(partner.place)}</span></li>`).join("")}
        </ul>
      `;
    }
    drawGlobalMap();
  }

  function drawGlobalMap() {
    const svgNode = $("#global-map");
    if (!svgNode) return;
    const width = 960;
    const height = window.matchMedia("(max-width: 760px)").matches ? 560 : 520;
    const renderId = ++globalMapRenderId;

    prepareGlobalMapSvg(svgNode, width, height);
    if (!window.d3 || !window.topojson) {
      renderGlobalMapFallback(svgNode, width, height, "World map data is temporarily unavailable. The partner list remains available.");
      return;
    }

    if (worldCountries) {
      renderGlobalMapSvg(svgNode, width, height, worldCountries);
      return;
    }

    renderGlobalMapFallback(svgNode, width, height, "Loading world map data...");
    loadWorldCountries()
      .then((countries) => {
        if (renderId === globalMapRenderId) renderGlobalMapSvg(svgNode, width, height, countries);
      })
      .catch(() => {
        if (renderId === globalMapRenderId) {
          renderGlobalMapFallback(svgNode, width, height, "World topology could not be loaded. The partner list remains available.");
        }
      });
  }

  function loadWorldCountries() {
    if (worldCountries) return Promise.resolve(worldCountries);
    if (!worldAtlasPromise) {
      worldAtlasPromise = d3.json(worldAtlasUrl).then((topology) => {
        if (!topology || !topology.objects || !topology.objects.countries || !window.topojson) {
          throw new Error("Missing world-atlas countries topology");
        }
        worldCountries = window.topojson.feature(topology, topology.objects.countries);
        return worldCountries;
      }).catch((error) => {
        worldAtlasPromise = null;
        throw error;
      });
    }
    return worldAtlasPromise;
  }

  function prepareGlobalMapSvg(svgNode, width, height) {
    svgNode.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svgNode.setAttribute("width", width);
    svgNode.setAttribute("height", height);
    svgNode.setAttribute("aria-busy", worldCountries ? "false" : "true");
  }

  function renderGlobalMapSvg(svgNode, width, height, countries) {
    const projection = d3.geoNaturalEarth1().fitExtent([[22, 22], [width - 22, height - 52]], { type: "Sphere" });
    const path = d3.geoPath(projection);
    const homeLonLat = [homeCollaborator.lon, homeCollaborator.lat];
    const homePoint = projection(homeLonLat);
    const campusPartners = globalCollaborators.filter(isCampusPartner);
    const externalPartners = globalCollaborators.filter((partner) => !isCampusPartner(partner));
    const mappedPartners = externalPartners.map((partner) => {
      const lonLat = getMapLonLat(partner);
      const point = projection(lonLat);
      return { ...partner, lonLat, point, label: getPartnerMapLabel(partner) };
    }).filter((partner) => partner.point);
    const homeTitle = [
      `${homeCollaborator.name}, ${homeCollaborator.place}`,
      ...campusPartners.map((partner) => `${partner.name}, ${partner.place}`)
    ].join(" | ");

    svgNode.setAttribute("aria-busy", "false");
    svgNode.innerHTML = `
      <title id="global-map-title">Global collaboration map</title>
      <desc id="global-map-desc">Natural Earth world map showing crimson great-circle research arcs from The University of Alabama in Tuscaloosa to external collaborators in Europe, Asia, Malaysia, California, and multiple US cities. Dense clusters use hover tooltips and the partner list instead of always-on labels. Campus partners are folded into the home node and listed in the partner list.</desc>
      <defs>
        <filter id="map-crimson-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3.2" result="blur"></feGaussianBlur>
          <feColorMatrix in="blur" type="matrix" values="1 0 0 0 0.62 0 0 0 0 0.10 0 0 0 0 0.20 0 0 0 0.68 0" result="glow"></feColorMatrix>
          <feMerge>
            <feMergeNode in="glow"></feMergeNode>
            <feMergeNode in="SourceGraphic"></feMergeNode>
          </feMerge>
        </filter>
      </defs>
      <rect class="map-ocean" width="${width}" height="${height}" rx="8"></rect>
      <path class="map-sphere" d="${path({ type: "Sphere" }) || ""}"></path>
      <path class="map-graticule" d="${path(d3.geoGraticule10()) || ""}"></path>
      <g class="map-land">
        ${countries.features.map((feature) => `<path d="${path(feature) || ""}"></path>`).join("")}
      </g>
      <g class="map-arcs" aria-hidden="true">
        ${mappedPartners.map((partner, index) => {
          const d = greatCirclePath(projection, homeLonLat, partner.lonLat, getShortArcBend(homePoint, partner.point, partner.name));
          return `
            <path class="map-arc-glow" d="${d}" pathLength="1"></path>
            <path class="map-arc-line" d="${d}" pathLength="1" style="--arc-index:${index}"></path>
          `;
        }).join("")}
      </g>
      <g class="map-markers">
        <g class="map-home" transform="translate(${homePoint[0].toFixed(1)} ${homePoint[1].toFixed(1)})">
          <title>${escapeHtml(homeTitle)}</title>
          <circle class="home-halo" r="19"></circle>
          <circle class="home-marker" r="8.5"></circle>
          <text class="map-label map-home-label" x="13" y="-12">UA Tuscaloosa</text>
        </g>
        ${mappedPartners.map((partner) => {
          const [x, y] = partner.point;
          const label = partner.label;
          return `
            <g class="map-partner" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" aria-label="${escapeHtml(partner.name)} (${escapeHtml(partner.place)})">
              <title>${escapeHtml(partner.name)} (${escapeHtml(partner.place)})</title>
              <circle r="${label.radius.toFixed(1)}"></circle>
              ${label.show ? `<text class="map-label" x="${label.dx}" y="${label.dy}" text-anchor="${label.anchor}">${escapeHtml(label.text)}</text>` : ""}
            </g>
          `;
        }).join("")}
      </g>
      <g class="map-legend" transform="translate(34 ${height - 34})">
        <circle class="home-marker" cx="0" cy="0" r="6"></circle><text x="14" y="4">Home node</text>
        <circle cx="142" cy="0" r="5"></circle><text x="156" y="4">External partner</text>
        <line x1="318" y1="0" x2="368" y2="0"></line><text x="380" y="4">Research arc</text>
      </g>
    `;
  }

  function renderGlobalMapFallback(svgNode, width, height, message) {
    svgNode.setAttribute("aria-busy", "false");
    svgNode.innerHTML = `
      <title id="global-map-title">Global collaboration map</title>
      <desc id="global-map-desc">${escapeHtml(message)} The full partner list remains visible next to this map.</desc>
      <rect class="map-ocean" width="${width}" height="${height}" rx="8"></rect>
      <ellipse class="map-fallback-sphere" cx="${width / 2}" cy="${height / 2 - 16}" rx="${width * 0.34}" ry="${height * 0.26}"></ellipse>
      <path class="map-fallback-arc" d="M${width * 0.36} ${height * 0.56} Q${width * 0.5} ${height * 0.26} ${width * 0.68} ${height * 0.42}"></path>
      <circle class="home-marker" cx="${width * 0.36}" cy="${height * 0.56}" r="8"></circle>
      <circle class="map-fallback-point" cx="${width * 0.68}" cy="${height * 0.42}" r="5"></circle>
      <text class="map-fallback-title" x="${width / 2}" y="${height * 0.78}" text-anchor="middle">Global collaboration map</text>
      <text class="map-fallback-note" x="${width / 2}" y="${height * 0.84}" text-anchor="middle">${escapeHtml(message)}</text>
    `;
  }

  function greatCirclePath(projection, startLonLat, targetLonLat, bend = 0) {
    const interpolate = d3.geoInterpolate(startLonLat, targetLonLat);
    const rawPoints = d3.range(45).map((step) => {
      const t = step / 44;
      const point = projection(interpolate(t));
      return point ? { point, t } : null;
    }).filter(Boolean);
    const points = bend ? bendProjectedPath(rawPoints, bend) : rawPoints.map((item) => item.point);
    if (!points.length) return "";
    return points.map((point, index) => {
      const previous = points[index - 1];
      const command = !index || (previous && Math.abs(point[0] - previous[0]) > 320) ? "M" : "L";
      return `${command}${point[0].toFixed(1)} ${point[1].toFixed(1)}`;
    }).join(" ");
  }

  function bendProjectedPath(items, bend) {
    const first = items[0]?.point;
    const last = items[items.length - 1]?.point;
    if (!first || !last) return items.map((item) => item.point);
    const dx = last[0] - first[0];
    const dy = last[1] - first[1];
    const distance = Math.hypot(dx, dy) || 1;
    const normalX = -dy / distance;
    const normalY = dx / distance;
    return items.map(({ point, t }) => {
      const offset = Math.sin(Math.PI * t) * bend;
      return [point[0] + normalX * offset, point[1] + normalY * offset];
    });
  }

  function getShortArcBend(startPoint, targetPoint, name) {
    if (!startPoint || !targetPoint) return 0;
    const distance = Math.hypot(targetPoint[0] - startPoint[0], targetPoint[1] - startPoint[1]);
    if (!distance || distance > 130) return 0;
    const direction = /atlanta|syracuse|oklahoma/i.test(name) ? -1 : 1;
    return direction * clamp(34 - distance * 0.12, 12, 28);
  }

  function isCampusPartner(partner) {
    return Math.abs(partner.lat - homeCollaborator.lat) < 0.08 && Math.abs(partner.lon - homeCollaborator.lon) < 0.08;
  }

  function getMapLonLat(partner) {
    if (/enuma/i.test(partner.name)) return [-122.27, 37.87];
    return [partner.lon, partner.lat];
  }

  function getPartnerMapLabel(partner) {
    const denseClusterLabel = { show: false, text: "", dx: 0, dy: 0, anchor: "start", radius: 4.4 };
    if (/wageningen/i.test(partner.name)) return { show: true, text: "Netherlands", dx: 10, dy: -14, anchor: "start", radius: 4.6 };
    if (/leiden|maastricht/i.test(partner.name)) return denseClusterLabel;
    if (/daegu/i.test(partner.name)) return { show: true, text: "Daegu", dx: 10, dy: -12, anchor: "start", radius: 4.6 };
    if (/seoul national|korea university|kongju national/i.test(partner.name)) return denseClusterLabel;
    if (/kuala lumpur/i.test(partner.name)) return { show: true, text: "Kuala Lumpur", dx: -10, dy: 18, anchor: "end", radius: 4.8 };
    if (/enuma/i.test(partner.name)) return { show: true, text: "Berkeley", dx: -10, dy: -12, anchor: "end", radius: 4.8 };
    if (/syracuse|georgia state|university of oklahoma|florida state|new york city|arizona state|florida gulf coast/i.test(partner.name)) return denseClusterLabel;
    return { show: true, text: partner.name, dx: 10, dy: -10, anchor: "start", radius: 4.8 };
  }

  function renderProjects() {
    const spotlightRoot = $("[data-project-spotlights]");
    if (spotlightRoot) {
      spotlightRoot.innerHTML = projectSpotlightSpecs.map((spotlight) => {
        const collaboration = collaborations.find((item) => item.title === spotlight.collaborationTitle) || collaborations[0];
        return `
          <article class="project-spotlight reveal">
            <img src="${escapeHtml(spotlight.image)}" width="1000" height="625" alt="" loading="lazy">
            <div>
              <div class="chips"><span class="chip">${escapeHtml(collaboration.status)}</span></div>
              <h3>${escapeHtml(spotlight.title)}</h3>
              <p>${escapeHtml(collaboration.text)}</p>
              <p><strong>Outcome:</strong> ${escapeHtml(spotlight.outcome)}</p>
              <p><strong>Partners:</strong> ${escapeHtml(collaboration.partners)}</p>
            </div>
          </article>
        `;
      }).join("");
    }

    const spotlightTitles = new Set(projectSpotlightSpecs.map((spotlight) => spotlight.collaborationTitle));
    const remainingCollaborations = collaborations.filter((item) => !spotlightTitles.has(item.title));
    $("[data-collaborations]").innerHTML = remainingCollaborations.map((item) => `
      <article class="collab-card reveal">
        <div class="chips"><span class="chip">${escapeHtml(item.status)}</span></div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.text)}</p>
        <p><strong>Partners:</strong> ${escapeHtml(item.partners)}</p>
      </article>
    `).join("");

    const priority = [
      "cobot-lab", "vr-safety-training", "ethobot-vr", "campus-digital-twin", "Swarm_ID", "reboot-seoul-2050", "forma",
      "TeachPlay",
      "korean-classroom-ai-teacher-training-sim",
      "counselcue",
      "TINA1.01",
      "chalk-and-chance",
      "sail",
      "ethobot3.2",
      "virtual-makerspace",
      "datasandbox-toolkit"
    ];
    const projects = [...(projectData.projects || [])].sort((a, b) => {
      const aPriority = priority.indexOf(a.name);
      const bPriority = priority.indexOf(b.name);
      if (aPriority !== -1 || bPriority !== -1) {
        if (aPriority === -1) return 1;
        if (bPriority === -1) return -1;
        return aPriority - bPriority;
      }
      return String(a.title || a.name).localeCompare(String(b.title || b.name));
    });
    const filterSpecs = [
      { id: "all", label: "All projects" },
      { id: "ai", label: "AI & adaptive" },
      { id: "xr", label: "XR & simulation" },
      { id: "games", label: "Games" },
      { id: "analytics", label: "Analytics & research" },
      { id: "open", label: "Open tools" }
    ];

    function projectFilterKeys(project) {
      const text = `${project.title || ""} ${project.summary || ""} ${(project.tags || []).join(" ")} ${project.language || ""}`.toLowerCase();
      const keys = ["all"];
      if (/\bai\b|agent|adaptive|llm|chatbot|mentor|tutor|gemini|socratic|coregulat/.test(text)) keys.push("ai");
      if (/\bvr\b|\bxr\b|openxr|webxr|unity|immersive|simulation|embodied|gaze|facs/.test(text)) keys.push("xr");
      if (/game|godot|rpg|arcade|gamelet|playtest|strategy simulation/.test(text)) keys.push("games");
      if (/analytics|data|research|nlp|visuali|network|timeline|bibliometric|dashboard|telemetry|methodolog/.test(text)) keys.push("analytics");
      if (/ethics|policy|guide|workflow|infrastructure|community|credential|open source|scorm|curat/.test(text)) keys.push("open");
      return [...new Set(keys)];
    }

    function renderProjectArchive(activeFilter = "all") {
      const filtered = projects.filter((project) => projectFilterKeys(project).includes(activeFilter));
      $("[data-project-count]").textContent = `Showing ${filtered.length} of ${projects.length} public projects`;
      $("[data-projects]").innerHTML = filtered.map((project) => {
        const destination = project.live || project.trailer || project.repo || "";
        const thumb = project.thumb
          ? `<a class="project-thumb" href="${escapeHtml(destination)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(project.title)}"><img src="${escapeHtml(project.thumb)}" width="640" height="400" alt="${escapeHtml(project.imageAlt || ("Project image from " + project.title))}" loading="lazy"></a>`
          : "";
        const screenshots = (project.screenshots || []).slice(0, 6);
        const screenshotStrip = screenshots.length
          ? `<div class="project-screenshot-strip" aria-label="Key screens from ${escapeHtml(project.title)}">${screenshots.map((shot) => `
              <a class="project-shot" href="${escapeHtml(shot.src)}" aria-label="Open ${escapeHtml(project.title)} ${escapeHtml(shot.label || "screen")} screenshot">
                <img src="${escapeHtml(shot.src)}" width="180" height="320" alt="${escapeHtml(project.title)} ${escapeHtml(shot.label || "screen")} screen" loading="lazy">
              </a>
            `).join("")}</div>`
          : "";
        const live = project.live
          ? `<a class="project-card-action project-card-action-primary" href="${escapeHtml(project.live)}" target="_blank" rel="noopener noreferrer">Live project</a>`
          : "";
        const repo = project.repo
          ? `<a class="project-card-action" href="${escapeHtml(project.repo)}" target="_blank" rel="noopener noreferrer">Source</a>`
          : "";
        const trailer = project.trailer
          ? `<a class="project-card-action${project.live ? "" : " project-card-action-primary"}" href="${escapeHtml(project.trailer)}" target="_blank" rel="noopener noreferrer">Watch trailer</a>`
          : "";
        return `
          <article class="project-card reveal${project.thumb ? "" : " project-card-no-thumb"}">
            <figure class="archive-project-preview">${thumb}${project.thumbnailCaption ? `<figcaption>${escapeHtml(project.thumbnailCaption)}</figcaption>` : ""}</figure>
            <div class="project-card-body">
              <div class="project-card-status">${escapeHtml(project.status || (project.live ? "Live" : "Research prototype"))}</div>
              <div class="chips">${(project.tags || []).slice(0, 3).map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("")}</div>
              <h3>${escapeHtml(project.title)}</h3>
              <p>${escapeHtml(project.summary)}</p>
              ${screenshotStrip}
              <div class="project-card-actions">${live}${trailer}${repo}</div>
            </div>
          </article>`;
      }).join("");
    }

    const filtersRoot = $("[data-project-filters]");
    filtersRoot.innerHTML = filterSpecs.map((filter) => {
      const count = projects.filter((project) => projectFilterKeys(project).includes(filter.id)).length;
      return `<button type="button" class="project-filter${filter.id === "all" ? " is-active" : ""}" data-project-filter="${filter.id}" aria-pressed="${filter.id === "all"}">${escapeHtml(filter.label)} <span>${count}</span></button>`;
    }).join("");
    filtersRoot.addEventListener("click", (event) => {
      const button = event.target.closest("[data-project-filter]");
      if (!button) return;
      filtersRoot.querySelectorAll("[data-project-filter]").forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      renderProjectArchive(button.dataset.projectFilter);
    });
    renderProjectArchive();
  }

  const grantFunderMarks = {
    imls: { name: "Institute of Museum and Library Services", src: "assets/funder-logos/imls.png", shape: "is-wide" },
    nrf: { name: "National Research Foundation of Korea", src: "assets/funder-logos/nrf-korea.jpg", shape: "is-wide" },
    ua: { name: "The University of Alabama", src: "assets/funder-logos/ua.svg", shape: "is-symbol" },
    ache: { name: "Alabama Commission on Higher Education", src: "assets/funder-logos/ache.png", shape: "is-symbol" },
    sec: { name: "Southeastern Conference", src: "assets/funder-logos/sec.png", shape: "is-symbol" },
    aera: { name: "American Educational Research Association", src: "assets/funder-logos/aera.png", shape: "is-wide" },
    aims: { name: "Advancing Innovative Math Solutions Collaboratory", src: "assets/funder-logos/aims.png", shape: "is-wide" },
    nsf: { name: "National Science Foundation", src: "assets/funder-logos/nsf.png", shape: "is-symbol" },
    nih: { name: "National Institutes of Health", src: "assets/funder-logos/nih.png", shape: "is-symbol" },
    ies: { name: "Institute of Education Sciences", src: "assets/funder-logos/ies.png", shape: "is-wide" },
    naed: { name: "National Academy of Education", src: "assets/funder-logos/naed.jpg", shape: "is-symbol" },
    spencer: { name: "Spencer Foundation", src: "assets/funder-logos/spencer.png", shape: "is-wide" },
    russellSage: { name: "Russell Sage Foundation", src: "assets/funder-logos/russell-sage.svg", shape: "is-symbol" },
    charlesKoch: { name: "Charles Koch Foundation", src: "assets/funder-logos/charles-koch.svg", shape: "is-symbol" },
    sony: { name: "Sony", src: "assets/funder-logos/sony.svg", shape: "is-wide" },
    microsoft: { name: "Microsoft Research", src: "assets/funder-logos/microsoft.svg", shape: "is-wide" },
    asmodee: { name: "Asmodee", src: "assets/funder-logos/asmodee.png", shape: "is-wide" },
    raais: { name: "The RAAIS Foundation", src: "assets/funder-logos/raais.png", shape: "is-symbol" },
    sentient: { name: "Sentient Foundation", src: "assets/funder-logos/sentient.svg", shape: "is-wide" }
  };

  function getGrantFunderMark(grant) {
    // Structured records from the CV pipeline carry the funder directly.
    if (grant.funderKey && grantFunderMarks[grant.funderKey]) return grantFunderMarks[grant.funderKey];
    if (grant.funder && !grant.funderKey) {
      const initials = grant.funder
        .replace(/\(.*?\)/g, "")
        .split(/[\s·]+/)
        .filter((word) => /^[A-Z]/.test(word) && !/^(The|Of|And|For)$/.test(word))
        .slice(0, 2)
        .map((word) => word[0])
        .join("");
      return { name: grant.funder, text: initials || grant.funder.slice(0, 2), shape: "is-text" };
    }
    const searchable = `${grant.title || ""} ${grant.meta || ""}`.toLowerCase();
    if (searchable.includes("museum and library services") || searchable.includes("imls")) return grantFunderMarks.imls;
    if (searchable.includes("national research foundation of korea") || searchable.includes("(nrf)")) return grantFunderMarks.nrf;
    if (searchable.includes("aera-nsf")) return grantFunderMarks.aera;
    if (searchable.includes("innovative math solutions") || searchable.includes("aims collaboratory") || searchable.includes("aims edudata")) return grantFunderMarks.aims;
    if (searchable.includes("institute of education sciences") || searchable.includes("(ies)")) return grantFunderMarks.ies;
    if (searchable.includes("national academy of education") || searchable.includes("naed")) return grantFunderMarks.naed;
    if (searchable.includes("spencer foundation")) return grantFunderMarks.spencer;
    if (searchable.includes("russell sage")) return grantFunderMarks.russellSage;
    if (searchable.includes("charles koch")) return grantFunderMarks.charlesKoch;
    if (searchable.includes("sony corporation") || searchable.includes("sony research")) return grantFunderMarks.sony;
    if (searchable.includes("microsoft")) return grantFunderMarks.microsoft;
    if (searchable.includes("asmodee")) return grantFunderMarks.asmodee;
    if (searchable.includes("raais")) return grantFunderMarks.raais;
    if (searchable.includes("sentient foundation")) return grantFunderMarks.sentient;
    if (searchable.includes("national institutes of health") || searchable.includes("(nih)")) return grantFunderMarks.nih;
    if (searchable.includes("national science foundation") || searchable.includes("nsf ritel") || searchable.includes("camel-cn")) return grantFunderMarks.nsf;
    if (searchable.includes("alabama commission on higher education")) return grantFunderMarks.ache;
    if (searchable.includes("sec faculty travel")) return grantFunderMarks.sec;
    return grantFunderMarks.ua;
  }

  function grantFunderLogo(grant, knownMark) {
    const funder = knownMark || getGrantFunderMark(grant);
    if (funder.text) {
      return `<span class="grant-funder-mark is-text" title="${escapeHtml(funder.name)}" aria-label="${escapeHtml(funder.name)}">${escapeHtml(funder.text)}</span>`;
    }
    return `
      <span class="grant-funder-mark ${funder.shape}" title="${escapeHtml(funder.name)}">
        <img src="${escapeHtml(funder.src)}" alt="${escapeHtml(`${funder.name} logo`)}" loading="lazy" decoding="async">
      </span>
    `;
  }


  function renderGrants() {
    const overviewMount = $("[data-grant-summary]");
    const timelineMount = $("[data-grants]");
    if (!overviewMount || !timelineMount) return;
    const portfolio = siteData.grantPortfolio || {};
    const displayGrant = (grant, status) => {
      const parts = String(grant.meta || "").split(" | ");
      const last = parts[parts.length - 1] || "";
      return {
        ...grant,
        role: grant.role || (/^(Lead PI|Co-PI|PI|Key Personnel|Project Lead|External Evaluator)\b/.test(parts[0]) ? parts[0] : ""),
        period: grant.period || (/\b(19|20)\d{2}\b/.test(last) && !last.includes("$") ? last : ""),
        status
      };
    };
    const funded = (siteData.grants?.funded || []).map((grant) => displayGrant(grant, "funded"));
    const pending = (siteData.grants?.pending || []).map((grant) => displayGrant(grant, "pending"));
    const all = [...funded, ...pending];

    const funderTotals = new Map();
    funded.forEach((grant) => {
      const mark = getGrantFunderMark(grant);
      const entry = funderTotals.get(mark.name) || { mark, total: 0 };
      entry.total += Number(grant.amountValue) || 0;
      funderTotals.set(mark.name, entry);
    });
    const funders = Array.from(funderTotals.values()).sort((a, b) => b.total - a.total);

    overviewMount.innerHTML = `
      <div class="grant-overview-copy">
        <p class="grant-lede">
          <strong>$${formatNumber(portfolio.fundedTotal || 0)}</strong> awarded across ${portfolio.fundedCount || funded.length} grants, fellowships, and student-support awards,
          with <strong>$${formatNumber(portfolio.pendingTotal || 0)}</strong> requested in ${portfolio.pendingCount || pending.length} pending proposals.
        </p>
        <div class="grant-filter" role="group" aria-label="Filter funding records">
          ${[["all", `All ${all.length}`], ["funded", `Funded ${funded.length}`], ["pending", `Pending ${pending.length}`]]
            .map(([value, label], index) => `<button type="button" data-grant-filter="${value}" aria-pressed="${index === 0}">${escapeHtml(label)}</button>`)
            .join("")}
        </div>
      </div>
      <div class="grant-funders" aria-label="Funders of awarded work">
        <span class="grant-funders-label">Awarded by</span>
        <div class="grant-funders-row">${funders.map((item) => grantFunderLogo(null, item.mark)).join("")}</div>
      </div>
    `;

    const spans = new Map(all.map((grant) => [grant, grantSpan(grant)]));
    const dated = Array.from(spans.values()).filter(Boolean);
    const minYear = Math.floor(Math.min(...dated.map((span) => span.start), new Date().getFullYear()));
    const maxYear = Math.ceil(Math.max(...dated.map((span) => span.end), new Date().getFullYear() + 1));
    const years = maxYear - minYear;
    const now = new Date();
    const todayPct = ((now.getFullYear() + now.getMonth() / 12 - minYear) / years) * 100;
    const pct = (value) => `${(((value - minYear) / years) * 100).toFixed(2)}%`;

    const byStart = (a, b) => (spans.get(b)?.start ?? -Infinity) - (spans.get(a)?.start ?? -Infinity);
    const groups = [
      { status: "funded", label: "Funded awards", note: "Newest first", items: [...funded].sort(byStart) },
      {
        status: "pending",
        label: "Pending proposals",
        note: "By proposed start",
        items: [...pending].sort((a, b) => (spans.get(a)?.start ?? Infinity) - (spans.get(b)?.start ?? Infinity))
      }
    ];

    const axis = Array.from({ length: years + 1 }, (_, index) => minYear + index)
      .map((year, index) => `<span style="left:${pct(year)}" class="${[index === years ? "is-last" : "", index % 2 ? "is-odd" : ""].join(" ").trim()}">${year}</span>`)
      .join("");

    timelineMount.style.setProperty("--grant-years", years);
    timelineMount.innerHTML = `
      <div class="grant-axis" aria-hidden="true">
        <span class="grant-axis-label">Project</span>
        <span class="grant-axis-track">${axis}<i class="grant-today-tag" style="left:${todayPct.toFixed(2)}%">Today</i></span>
        <span class="grant-axis-amount">Amount</span>
      </div>
      ${groups.map((group) => `
        <div class="grant-group" data-grant-group="${group.status}">
          <h3 class="grant-group-title">${escapeHtml(group.label)} <small>${escapeHtml(group.note)}</small></h3>
          ${group.items.map((grant) => grantRow(grant, spans.get(grant), pct, todayPct)).join("")}
        </div>
      `).join("")}
    `;

    overviewMount.querySelectorAll("[data-grant-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        const value = button.dataset.grantFilter;
        overviewMount.querySelectorAll("[data-grant-filter]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
        timelineMount.querySelectorAll("[data-grant-group]").forEach((group) => {
          group.hidden = value !== "all" && group.dataset.grantGroup !== value;
        });
      });
    });
  }

  const GRANT_MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

  function grantSpan(grant) {
    const period = String(grant.period || "");
    const parts = period.split(/\s+[–-]\s+|–/).map((part) => part.trim()).filter(Boolean);
    const point = (text, isEnd) => {
      const year = Number((text.match(/(19|20)\d{2}/) || [])[0]);
      if (!year) return null;
      const month = GRANT_MONTHS.findIndex((name) => text.toLowerCase().includes(name));
      if (month < 0) return isEnd ? year + 1 : year;
      return isEnd ? year + (month + 1) / 12 : year + month / 12;
    };
    if (!parts.length) {
      const fallback = Number(grant.startYear);
      return fallback ? { start: fallback, end: fallback + 1 } : null;
    }
    const start = point(parts[0], false);
    const end = point(parts[parts.length - 1], true);
    if (start == null || end == null) return null;
    return { start, end: Math.max(end, start + 1 / 12) };
  }

  // Show the sponsor line only when it adds something beyond the funder name.
  function grantProgramLabel(sponsor, funderName) {
    if (!sponsor) return "";
    const funderWords = String(funderName || "").toLowerCase().match(/[a-z]{3,}/g) || [];
    const leftover = (sponsor.toLowerCase().match(/[a-z]{3,}/g) || []).filter((word) => !funderWords.includes(word));
    return leftover.join("").length < 6 ? "" : sponsor;
  }

  function grantRow(grant, span, pct, todayPct) {
    const mark = getGrantFunderMark(grant);
    const funderName = grant.funder || mark.name;
    const role = grant.role && grant.role !== "Awardee" ? grant.role : grant.status === "funded" ? "Awardee" : "";
    const team = (grant.collaborators || []).map((member) => `${member.name}${member.role ? ` (${member.role})` : ""}`);
    const bar = span
      ? `<span class="grant-bar" style="left:${pct(span.start)};width:calc(${pct(span.end)} - ${pct(span.start)})"></span>`
      : `<span class="grant-undated">${escapeHtml((grant.notes || [])[0] || "Dates to be set")}</span>`;
    const amountLabel = grant.amount === "pending" ? "TBD" : grant.amount;
    const details = [
      ["Role", role],
      ["Team", team.length ? `Dr. Moon with ${team.join(", ")}` : ""],
      ["Funder", funderName],
      ["Program", grantProgramLabel(grant.sponsor, funderName)],
      ["Period", grant.period || ""],
      [grant.amountLabel || "Amount", grant.amount === "pending" ? "Not specified" : grant.amount],
      ["Amount detail", grant.amountDetail || ""],
      ["Notes", (grant.notes || []).join(" · ")]
    ].filter(([, value]) => value);
    return `
      <details class="grant-row is-${grant.status}">
        <summary>
          <span class="grant-row-label">
            <span class="grant-row-title">${escapeHtml(grant.title)}</span>
            <span class="grant-row-sub">${escapeHtml([role, funderName].filter(Boolean).join(" · "))}</span>
          </span>
          <span class="grant-row-track">
            <i class="grant-today" style="left:${todayPct.toFixed(2)}%"></i>
            ${bar}
          </span>
          <span class="grant-row-amount">${escapeHtml(amountLabel)}</span>
        </summary>
        <div class="grant-row-detail">
          ${grantFunderLogo(grant)}
          <dl>
            ${details.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}
          </dl>
        </div>
      </details>
    `;
  }


  function setupNavigation() {
    const header = $("[data-header]");
    const nav = $(".site-nav");
    const toggle = $(".nav-toggle");
    const links = $$(".site-nav a");
    const sections = links.map((link) => $(link.getAttribute("href"))).filter(Boolean);

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("is-open", !expanded);
      document.body.classList.toggle("nav-open", !expanded);
    });

    links.forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    }));

    window.addEventListener("scroll", () => {
      header.classList.toggle("is-condensed", window.scrollY > 32);
    }, { passive: true });

    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 });

    sections.forEach((section) => navObserver.observe(section));
  }

  function setupTheme() {
    const stored = localStorage.getItem("addie-theme");
    const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.dataset.theme = stored || preferred;
    $("[data-theme-toggle]").addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("addie-theme", next);
    });
  }

  function setupReveals() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      $$(".reveal").forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    }, { threshold: 0.16 });
    $$(".reveal").forEach((node) => observer.observe(node));
  }

  function setupCounters() {
    const counters = $$("[data-counter]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const node = entry.target;
        const raw = node.dataset.counter;
        const numeric = Number(String(raw).replace(/[^0-9]/g, ""));
        if (!numeric || raw.includes("$")) {
          node.textContent = raw;
          observer.unobserve(node);
          return;
        }
        const start = performance.now();
        const duration = 900;
        function tick(now) {
          const t = Math.min(1, (now - start) / duration);
          node.textContent = String(Math.round(numeric * (1 - Math.pow(1 - t, 3))));
          if (t < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        observer.unobserve(node);
      });
    }, { threshold: 0.8 });
    counters.forEach((counter) => observer.observe(counter));
  }

  function setupContactForm() {
    $("[data-contact-form]").addEventListener("submit", (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = new FormData(form);
      const subject = encodeURIComponent(`AdDIE Lab inquiry from ${data.get("name")}`);
      const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
      window.location.href = `mailto:jmoon19@ua.edu?subject=${subject}&body=${body}`;
    });
  }

  function setupBackToTop() {
    const button = $("[data-back-to-top]");
    if (!button) return;
    window.addEventListener("scroll", () => {
      button.classList.toggle("is-visible", window.scrollY > 720);
    }, { passive: true });
    button.addEventListener("click", () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  function setupHeroNetwork() {
    const canvas = $("[data-hero-network]");
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const palette = ["#9e1b32", "#c93951", "#b6812d", "#2b8c87", "#f3d698"];
    const pointer = { x: 0, y: 0 };
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let frameId = 0;
    let active = true;
    let last = 0;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
      draw(0, true);
    }

    function createParticles() {
      const isMobile = width < 720;
      const count = reduceMotion ? (isMobile ? 34 : 54) : (isMobile ? 46 : 82);
      particles = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 0.86 + 0.14,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.08,
        vz: (Math.random() - 0.5) * 0.0016,
        r: Math.random() * 1.8 + 0.8,
        color: palette[index % palette.length]
      }));
    }

    function projected(particle) {
      const depth = 0.48 + particle.z * 0.82;
      const parallaxX = pointer.x * (particle.z - 0.5) * 18;
      const parallaxY = pointer.y * (particle.z - 0.5) * 12;
      return {
        x: (particle.x - width / 2) * depth + width / 2 + parallaxX,
        y: (particle.y - height / 2) * depth + height / 2 + parallaxY,
        r: particle.r * (0.72 + particle.z * 1.35),
        alpha: 0.22 + particle.z * 0.62
      };
    }

    function step(delta) {
      particles.forEach((particle) => {
        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;
        particle.z += particle.vz * delta;

        if (particle.x < -40) particle.x = width + 40;
        if (particle.x > width + 40) particle.x = -40;
        if (particle.y < -40) particle.y = height + 40;
        if (particle.y > height + 40) particle.y = -40;
        if (particle.z < 0.12 || particle.z > 1) particle.vz *= -1;
      });
    }

    function draw(now, staticFrame = false) {
      const delta = Math.min(34, now - last || 16);
      last = now;
      if (!staticFrame && !reduceMotion) step(delta);

      ctx.clearRect(0, 0, width, height);
      const gradient = ctx.createRadialGradient(width * 0.52, height * 0.42, 0, width * 0.52, height * 0.42, Math.max(width, height) * 0.62);
      gradient.addColorStop(0, "rgba(255, 246, 220, 0.1)");
      gradient.addColorStop(0.42, "rgba(158, 27, 50, 0.08)");
      gradient.addColorStop(1, "rgba(4, 5, 10, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      const points = particles.map(projected);
      for (let i = 0; i < points.length; i += 1) {
        for (let j = i + 1; j < points.length; j += 1) {
          const a = points[i];
          const b = points[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.hypot(dx, dy);
          const threshold = width < 720 ? 118 : 156;
          if (distance > threshold) continue;
          const alpha = (1 - distance / threshold) * Math.min(a.alpha, b.alpha) * 0.35;
          ctx.strokeStyle = `rgba(246, 217, 160, ${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      points.forEach((point, index) => {
        const particle = particles[index];
        ctx.fillStyle = hexToRgba(particle.color, point.alpha);
        ctx.shadowBlur = 16 * particle.z;
        ctx.shadowColor = particle.color;
        ctx.beginPath();
        ctx.arc(point.x, point.y, point.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;

      if (active && !reduceMotion && !staticFrame) {
        frameId = requestAnimationFrame(draw);
      }
    }

    function play() {
      if (reduceMotion || frameId || !active) return;
      last = performance.now();
      frameId = requestAnimationFrame(draw);
    }

    function pause() {
      if (!frameId) return;
      cancelAnimationFrame(frameId);
      frameId = 0;
    }

    window.addEventListener("resize", debounce(resize, 180));
    window.addEventListener("pointermove", (event) => {
      pointer.x = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointer.y = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    }, { passive: true });
    document.addEventListener("visibilitychange", () => {
      active = document.visibilityState === "visible";
      if (active) play();
      else pause();
    });

    const observer = new IntersectionObserver((entries) => {
      active = entries.some((entry) => entry.isIntersecting) && document.visibilityState === "visible";
      if (active) play();
      else pause();
    }, { threshold: 0.02 });
    observer.observe(canvas);

    resize();
    if (reduceMotion) draw(0, true);
    else play();
  }

  function drawConstellation() {
    if (!window.d3) {
      $("#constellation-viz").outerHTML = "<p class='form-note'>Network visualization loads when D3 is available.</p>";
      return;
    }
    const svg = d3.select("#constellation-viz");
    const shell = $(".viz-shell");
    const isMobile = window.matchMedia("(max-width: 760px)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = Math.max(shell.clientWidth, isMobile ? 760 : 720);
    const height = isMobile ? 560 : 620;
    svg.attr("viewBox", `0 0 ${width} ${height}`).attr("width", width).attr("height", height);

    const topicCounts = new Map();
    (siteData.publications || []).forEach((pub) => {
      (pub.tags || []).forEach((tag) => topicCounts.set(tag, (topicCounts.get(tag) || 0) + 1));
    });

    const themeNodes = [
      { id: "Immersive learning", label: "Immersive learning", type: "theme", r: 17, tags: ["XR", "Game-Based"] },
      { id: "Learning analytics", label: "Learning analytics", type: "theme", r: 17, tags: ["Analytics"] },
      { id: "Inclusive design", label: "Inclusive design", type: "theme", r: 17, tags: ["Review"] },
      { id: "GenAI learning", label: "GenAI learning", type: "theme", r: 17, tags: ["GenAI", "Teacher Ed"] },
      { id: "STEM education", label: "STEM education", type: "theme", r: 17, tags: ["STEM"] }
    ];
    const personNodes = people.flatMap((group) => group.items).map((person) => ({
      id: person.name,
      label: shortPersonLabel(person.name),
      type: "person",
      r: person.avatar ? 13 : 10,
      chips: cleanChips(person.chips)
    }));
    const outputNodes = Array.from(topicCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 9)
      .map(([tag, count]) => ({ id: `Output: ${tag}`, label: tag, type: "output", r: 7 + Math.min(count, 20) / 2, count }));
    const nodes = [
      { id: "AdDIE Lab", label: "AdDIE Lab", type: "hub", r: 26 },
      ...themeNodes,
      ...personNodes,
      ...outputNodes
    ];
    const links = themeNodes.map((node) => ({ source: "AdDIE Lab", target: node.id, strength: 0.9 }));
    const themeByTag = new Map(themeNodes.flatMap((theme) => theme.tags.map((tag) => [tag, theme.id])));
    personNodes.forEach((person, index) => {
      const matchedThemes = person.chips.map((chip) => themeByTag.get(chip)).filter(Boolean);
      const targets = matchedThemes.length ? Array.from(new Set(matchedThemes)) : [themeNodes[index % themeNodes.length].id];
      targets.forEach((target) => links.push({ source: person.id, target, strength: 0.42 }));
    });
    outputNodes.forEach((output, index) => {
      links.push({ source: output.id, target: themeByTag.get(output.label) || themeNodes[index % themeNodes.length].id, strength: 0.55 });
      links.push({ source: "AdDIE Lab", target: output.id, strength: 0.18 });
    });
    personNodes.slice(0, 5).forEach((person, index) => {
      links.push({ source: person.id, target: outputNodes[index % outputNodes.length].id, strength: 0.2 });
    });

    const color = { hub: "#111014", theme: "#9e1b32", person: "#2b8c87", output: "#b6812d" };
    svg.selectAll("*").remove();

    const link = svg.append("g")
      .attr("class", "constellation-links")
      .selectAll("line")
      .data(links)
      .join("line");

    const node = svg.append("g")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .call(d3.drag()
        .on("start", (event, d) => {
          if (!event.active) simulation.alphaTarget(0.3).restart();
          d.fx = d.x;
          d.fy = d.y;
        })
        .on("drag", (event, d) => {
          d.fx = event.x;
          d.fy = event.y;
        })
        .on("end", (event, d) => {
          if (!event.active) simulation.alphaTarget(0);
          d.fx = null;
          d.fy = null;
        }));

    node.append("circle")
      .attr("r", (d) => d.r)
      .attr("fill", (d) => color[d.type])
      .attr("fill-opacity", 0.92);

    node.append("text")
      .attr("class", "constellation-label")
      .attr("x", (d) => d.r + 8)
      .attr("y", 4)
      .text((d) => d.label);

    const simulation = d3.forceSimulation(nodes)
      .force("link", d3.forceLink(links).id((d) => d.id).distance((d) => d.source.id === "AdDIE Lab" ? 130 : 92).strength((d) => d.strength || 0.3))
      .force("charge", d3.forceManyBody().strength((d) => d.type === "hub" ? -520 : -260))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("x", d3.forceX((d) => d.type === "person" ? width * 0.72 : d.type === "output" ? width * 0.28 : width * 0.5).strength(0.035))
      .force("y", d3.forceY(height / 2).strength(0.045))
      .force("collision", d3.forceCollide().radius((d) => d.r + (d.type === "person" ? 54 : d.type === "theme" ? 56 : 42)));

    function ticked() {
      link
        .attr("x1", (d) => clamp(d.source.x, 30, width - 30))
        .attr("y1", (d) => clamp(d.source.y, 58, height - 58))
        .attr("x2", (d) => clamp(d.target.x, 30, width - 30))
        .attr("y2", (d) => clamp(d.target.y, 58, height - 58));
      node.attr("transform", (d) => `translate(${clamp(d.x, 34, width - 230)},${clamp(d.y, 58, height - 58)})`);
    }

    if (reduceMotion) {
      simulation.stop();
      for (let i = 0; i < 180; i += 1) simulation.tick();
      ticked();
    } else {
      simulation.on("tick", ticked);
    }
  }

  // Auto-sync paper records (publications, working papers, grants, stats) from the
  // personal CV site's live data file. Same origin (educatian.github.io), so no CORS
  // concern; the bundled assets/data/cv-site-data.js snapshot is the offline fallback.
  // Whenever the CV site regenerates its data, this site reflects it on next load.
  const CV_DATA_URL = "https://educatian.github.io/cv/assets/site-data.generated.json";
  const SCHOLAR_ANALYTICS_URL = "https://educatian.github.io/cv/assets/research-analytics-scholar.json";
  const SYNC_KEYS = [
    "generatedAt",
    "sourceCv",
    "publications",
    "completeJournalArticles",
    "bookChapters",
    "workingPapers",
    "workingPaperSummary",
    "grants",
    "grantPortfolio",
    "stats",
    "talks",
    "news",
    "honors",
    "teaching"
  ];

  function renderCvSyncStatus(source = "bundled snapshot") {
    const mount = $("[data-cv-sync-status]");
    if (!mount) return;
    const generatedAt = new Date(siteData.generatedAt || "");
    if (Number.isNaN(generatedAt.getTime())) {
      mount.textContent = `Using the ${source}.`;
      return;
    }
    const readable = new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    }).format(generatedAt);
    mount.innerHTML = `Synced from the CV site · <time datetime="${escapeHtml(generatedAt.toISOString())}">${escapeHtml(readable)}</time> · ${escapeHtml(source)}`;
  }

  async function syncPaperRecords() {
    if (!window.fetch || location.protocol === "file:") return;
    try {
      const res = await fetch(CV_DATA_URL, { cache: "no-cache" });
      if (!res.ok) return;
      const fresh = await res.json();
      if (!fresh || typeof fresh !== "object") return;
      const bundledTimestamp = Date.parse(siteData.generatedAt || "");
      const liveTimestamp = Date.parse(fresh.generatedAt || "");
      if (
        Number.isFinite(bundledTimestamp) &&
        Number.isFinite(liveTimestamp) &&
        liveTimestamp < bundledTimestamp
      ) {
        return;
      }
      let changed = false;
      SYNC_KEYS.forEach((key) => {
        if (fresh[key] != null) {
          siteData[key] = fresh[key];
          changed = true;
        }
      });
      if (!changed) return;
      // Re-render only the record-driven sections; lab-specific content stays put.
      renderStats();
      renderAdvisingImpact();
      renderPublicationFilters();
      renderPublications();
      renderTalks();
      renderNewsAndHonors();
      renderResearchImpact();
      renderGrants();
      renderCvSyncStatus("live CV record");
      window.__addieCourses?.render();
      drawConstellation();
    } catch (err) {
      // Offline, blocked, or CV data unavailable: keep the bundled snapshot silently.
    }
  }

  async function syncScholarAnalytics() {
    renderResearchImpact();
    if (!window.fetch || location.protocol === "file:") return;
    try {
      const res = await fetch(SCHOLAR_ANALYTICS_URL, { cache: "no-cache" });
      if (!res.ok) return;
      const fresh = await res.json();
      if (!fresh || typeof fresh !== "object") return;
      // Ignore empty or stale snapshots (a failed Scholar scrape returns zeros and no yearly data).
      const freshTotal = Number(fresh.summary?.totalCitations) || 0;
      const freshYears = Array.isArray(fresh.annualCitations) ? fresh.annualCitations.filter((item) => Number(item.citations) > 0) : [];
      if (freshTotal < scholarFallback.summary.totalCitations || !freshYears.length) return;
      scholarAnalytics = {
        ...scholarFallback,
        ...fresh,
        profileUrl: verifiedLinks.scholar,
        summary: { ...scholarFallback.summary, ...(fresh.summary || {}) },
        annualCitations: freshYears
      };
      renderResearchImpact();
    } catch {
      scholarAnalytics = scholarFallback;
      renderResearchImpact();
    }
  }

  function init() {
    renderStats();
    renderResearch();
    renderResearchImpact();
    renderPeople();
    renderAdvisingImpact();
    renderPublicationFilters();
    renderPublications();
    renderTalks();
    renderProjects();
    renderGlobalCollaborations();
    renderGrants();
    renderOpenScience();
    renderNewsAndHonors();
    renderCvSyncStatus();
    setupTheme();
    setupNavigation();
    setupReveals();
    setupCounters();
    setupHeroNetwork();
    setupContactForm();
    setupBackToTop();
    drawConstellation();
    window.addEventListener("resize", debounce(drawConstellation, 220));
    window.addEventListener("resize", debounce(drawGlobalMap, 220));
    syncPaperRecords();
    syncScholarAnalytics();
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value || 0));
  }

  function hexToRgba(hex, alpha) {
    const normalized = String(hex || "#ffffff").replace("#", "");
    const value = Number.parseInt(normalized.length === 3 ? normalized.replace(/(.)/g, "$1$1") : normalized, 16);
    const r = (value >> 16) & 255;
    const g = (value >> 8) & 255;
    const b = value & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function shortPersonLabel(name) {
    const cleaned = String(name || "")
      .replace(/^Dr\.\s*/i, "")
      .replace(/"([^"]+)"/g, "$1")
      .trim();
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length <= 2) return cleaned;
    return `${parts[0]} ${parts[parts.length - 1]}`;
  }

  function debounce(fn, wait) {
    let id;
    return (...args) => {
      clearTimeout(id);
      id = setTimeout(() => fn(...args), wait);
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
