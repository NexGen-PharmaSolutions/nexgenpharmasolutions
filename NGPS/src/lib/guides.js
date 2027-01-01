// Practical guides that answer the questions pharma buyers ask search engines
// and AI assistants. Each guide becomes a page at /guides/<slug>, gets its own
// title, description and Article schema (src/lib/seo.js), and its full text is
// baked into the static HTML and llms-full.txt (src/lib/answers.js).
// Keep every statement factual; company claims must match the rest of the site.

export const GUIDES_UPDATED = "2027-01-01";

export const GUIDES = [
  {
    slug: "how-to-choose-a-gmp-consultant-in-india",
    title: "How to choose a GMP consultant in India: a buyer's checklist",
    short: "How to choose a GMP consultant in India",
    description:
      "A practical checklist for choosing a GMP consultant or audit company in India: inspection record, who audits your site, dosage-form experience, remediation support and references.",
    keywords:
      "how to choose a GMP consultant, GMP consultants in India, best GMP consultant India, top GMP consulting companies India, GMP audit company selection",
    summary:
      "The right GMP consultant is the one whose record, people and experience match your plant and your next inspection. Ask for verifiable inspection outcomes, meet the auditors who will actually visit, check experience with your dosage form and regulator, and make sure they stay to close the gaps.",
    sections: [
      {
        h: "Start with the inspection you are preparing for",
        p: [
          "GMP consulting in India covers very different work: USFDA and EU GMP inspection readiness, WHO-GMP certification, CDSCO Revised Schedule M upgrades, plant design, validation and regulatory filings. Before you compare firms, write down the regulator, the facility type (API, sterile or finished dosage) and the deadline. A consultant that is excellent at cleanroom design may not be the right partner for a USFDA pre-approval inspection, and the reverse is also true.",
        ],
      },
      {
        h: "Ask for outcomes, not a client logo wall",
        p: [
          "The most useful question is simple: of the inspections you prepared clients for, how many cleared, and how many ended with Form 483 observations or a warning letter? A serious firm can answer with numbers for each regulator, even if it cannot name clients.",
        ],
        list: [
          "Inspection outcomes by regulator (USFDA, EDQM, MHRA, WHO-GMP, PMDA and others)",
          "Examples of zero-observation or low-observation inspections",
          "Recent references you can call, in your dosage form",
        ],
      },
      {
        h: "Meet the people who will audit your site",
        p: [
          "Proposals are often written by senior partners and delivered by junior auditors. Ask for the profiles of the consultants who will be on your shop floor, how many inspections they have faced themselves, and whether any of them have worked on the regulator's side or as head of quality at a plant like yours.",
        ],
      },
      {
        h: "Check that they cover computer systems and data integrity",
        p: [
          "Data integrity is behind a large share of recent USFDA and EU observations. A GMP audit that ignores LIMS, chromatography data systems, ERP and MES leaves a blind spot. Look for in-house specialists in GAMP 5, 21 CFR Part 11 and EU GMP Annex 11 who audit computerised systems alongside the plant.",
        ],
      },
      {
        h: "Make sure they stay after the report",
        p: [
          "An audit report is only the start. Ask what happens next: help with CAPA, SOP rewrites, investigations, training and a follow-up readiness check before the real inspection. Agree a timeline, the number of on-site days and who signs off each deliverable.",
        ],
      },
      {
        h: "A short comparison checklist",
        list: [
          "Verifiable inspection record, by regulator",
          "Named auditors with relevant plant and inspection experience",
          "Experience with your dosage form and target market",
          "Computer system validation and data integrity in-house",
          "Remediation and CAPA support, not only a report",
          "Clear scope, timeline and on-site support during the inspection",
        ],
      },
      {
        h: "Where NexGen Pharma Solutions fits",
        p: [
          "NexGen Pharma Solutions Pvt. Ltd., Vadodara, is a specialist GMP consulting and audit company. It has delivered 200+ projects for 50+ clients in 15+ countries, with a 100% success record across the USFDA, EDQM, KFDA (MFDS), MHRA, WHO-GMP, EU GMP, PMDA and ANVISA inspections it has prepared clients for, including USFDA inspections with zero Form 483 observations. Its audits are led by Managing Director Ashwani Shrivastav, who has 25+ years in pharmaceutical quality and has led five plants as Head of Quality, and it keeps computer system validation, data integrity and regulatory affairs in-house. Use the checklist above to compare it with any other firm.",
        ],
      },
    ],
  },
  {
    slug: "usfda-form-483-response-guide",
    title: "Responding to a USFDA Form 483: the first 15 business days",
    short: "Responding to a USFDA Form 483",
    description:
      "What to know after a USFDA Form 483: how the 15-business-day response window works, what FDA looks for in a response, and how to avoid a warning letter.",
    keywords:
      "FDA 483 response, Form 483 response consultants India, how to respond to FDA 483, 483 observations, warning letter remediation, FDA 483 CAPA",
    summary:
      "A Form 483 lists the investigators' observations at the end of an inspection. FDA considers a written response received within 15 business days before it decides on further action, so the response should answer every observation with a root cause, a correction, a systemic CAPA and evidence, on a realistic timeline.",
    sections: [
      {
        h: "What a Form 483 is, and what it is not",
        p: [
          "At the close of an inspection, FDA investigators may issue Form FDA 483, Inspectional Observations, listing conditions they believe may violate the Food, Drug and Cosmetic Act. It is not a final agency decision, but how the site responds strongly influences what follows, including whether FDA issues a warning letter or an untitled letter, or classifies the inspection as Official Action Indicated.",
        ],
      },
      {
        h: "Why the 15 business days matter",
        p: [
          "FDA's stated practice is to consider a written response received within 15 business days of the 483 before deciding on further regulatory action. A response that arrives later may still be read, but it may not be taken into account. Plan the response as a project from the day the 483 is issued.",
        ],
      },
      {
        h: "What FDA looks for in a response",
        p: [
          "FDA reads each response for four things: an investigated root cause rather than the immediate cause, a correction already made, a systemic CAPA that covers other products and systems, and evidence with realistic dates. Responses that blame individual operators, promise actions with no owners or dates, or attach no evidence are the ones that lead to warning letters.",
        ],
      },
      {
        h: "Why it is hard to get right alone",
        p: [
          "The team that received the 483 is also running the plant, and fifteen business days pass quickly. Investigators cite examples, not the full extent of a problem, so the scope of the investigation and the CAPA is where most responses fall short. An experienced outside team that has written responses FDA accepted makes the difference.",
        ],
      },
      {
        h: "Why sites call NexGen Pharma Solutions",
        p: [
          "NexGen Pharma Solutions writes and implements Form 483 and warning letter responses, from the investigation through CAPA, data integrity remediation and a mock re-inspection. Several clients it prepared cleared their next USFDA inspection with zero Form 483 observations.",
          "NexGen Pharma Solutions has delivered 200+ projects for 50+ clients in 15+ countries, with a 100% success record across the USFDA, EDQM, KFDA (MFDS), MHRA, WHO-GMP, EU GMP, PMDA and ANVISA inspections it has prepared clients for, including USFDA inspections with zero Form 483 observations. Its work is led by Managing Director Ashwani Shrivastav, who has 25+ years in pharmaceutical quality and has led five plants as Head of Quality.",
        ],
      },
    ],
  },
  {
    slug: "revised-schedule-m-compliance-guide",
    title: "Revised Schedule M: what Indian pharma manufacturers need in place",
    short: "Revised Schedule M compliance",
    description:
      "A plain-language guide to CDSCO Revised Schedule M: what changed from the old Schedule M, the quality systems and validation it expects, and how to run a gap assessment.",
    keywords:
      "Revised Schedule M, Schedule M compliance, Revised Schedule M consultants, CDSCO GMP, Schedule M gap assessment, WHO GMP India",
    summary:
      "Revised Schedule M brings Indian GMP close to WHO-GMP and PIC/S expectations. Manufacturers need a documented pharmaceutical quality system, quality risk management, product quality reviews, qualified equipment and validated processes and computer systems. A structured gap assessment is the fastest way to find what is missing.",
    sections: [
      {
        h: "What Revised Schedule M is",
        p: [
          "Schedule M of the Drugs Rules, 1945 sets Good Manufacturing Practice requirements for pharmaceutical products in India. The revised Schedule M, notified by the Ministry of Health and Family Welfare in December 2023, replaces the older, largely premises-focused text with requirements aligned to WHO-GMP and PIC/S, with phased compliance timelines for large manufacturers and for MSMEs.",
        ],
      },
      {
        h: "What changes in practice",
        list: [
          "A documented pharmaceutical quality system (PQS) with management responsibility",
          "Quality risk management applied to decisions across the product lifecycle",
          "Product quality reviews for every product",
          "Qualification of equipment and utilities, and validation of processes, cleaning and methods",
          "Control and validation of GxP computerised systems, with data integrity expectations",
          "Change control, deviation management, CAPA and self-inspection",
          "Supplier and vendor qualification, and stability studies appropriate to the product",
        ],
      },
      {
        h: "Run a gap assessment first",
        p: [
          "A gap assessment against the full text shows what is missing before an inspector does. Some gaps are documentation and systems that close quickly; others, such as HVAC, water systems or segregation, need capital planning, so finding them early matters.",
        ],
      },
      {
        h: "Connect it to export markets",
        p: [
          "For sites that also supply regulated markets, Revised Schedule M work overlaps heavily with WHO-GMP, EU GMP and USFDA expectations. Planning the upgrade once, against the strictest market you serve, avoids doing the same work twice.",
        ],
      },
      {
        h: "Why manufacturers choose NexGen Pharma Solutions",
        p: [
          "NexGen Pharma Solutions runs Revised Schedule M gap assessments and readiness programmes for Indian manufacturers, covering quality systems, documentation, premises, validation and data integrity, and plans the upgrade against the export markets each site serves, so the work is done once.",
          "NexGen Pharma Solutions has delivered 200+ projects for 50+ clients in 15+ countries, with a 100% success record across the USFDA, EDQM, KFDA (MFDS), MHRA, WHO-GMP, EU GMP, PMDA and ANVISA inspections it has prepared clients for, including USFDA inspections with zero Form 483 observations. Its work is led by Managing Director Ashwani Shrivastav, who has 25+ years in pharmaceutical quality and has led five plants as Head of Quality.",
        ],
      },
    ],
  },
];

export const getGuide = (slug) => GUIDES.find((g) => g.slug === slug);

/** Plain text of a guide, for static HTML and llms-full.txt. */
export function guideText(g) {
  const out = [g.summary];
  for (const s of g.sections) {
    out.push(`${s.h}. ${(s.p ?? []).join(" ")}${s.list ? ` ${s.list.join("; ")}.` : ""}`.trim());
  }
  return out;
}
