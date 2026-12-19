/*
  Dharma Labs building archive data.
  TO ADD AN ENTRY: add one object to this list. It appears in the
  Building archive automatically, and on the home page "Latest from
  the lab" if its sort value is among the newest. No home page edit
  needed. Types: challenge, workbooks, agents, sessions, other.
  Statuses stay honest: Live, Shipped, In progress, Prototype,
  Checkpoint, Note. Tested/stop-line detail goes in `detail`, not
  the summary. Links: live, code and post links per entry.
*/
window.DL_ENTRIES = [
  {
    "slug": "restoration-advisor",
    "title": "Restoration Advisor",
    "type": "challenge",
    "series": "Day 0",
    "date": "Nov 2026",
    "sort": 320,
    "status": "Live",
    "summary": "An AI advisor that helps plan vehicle restorations: parts, costs and timelines.",
    "detail": "",
    "links": [
      {
        "label": "Try it live ↗",
        "url": "https://day-0-restoration-advisor.vercel.app/"
      },
      {
        "label": "Code",
        "url": "https://github.com/dharmatejav-lab/0450garage-ai-challenge"
      },
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7532330097148702720/"
      },
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:activity:7532330098323124224/"
      }
    ],
    "featured": true
  },
  {
    "slug": "dharma-labs-tej",
    "title": "Dharma Labs + TEJ",
    "type": "challenge",
    "series": "Day 1",
    "date": "Nov 2026",
    "sort": 325,
    "status": "Live",
    "summary": "This site, and TEJ, the assistant that answers questions about my work.",
    "detail": "",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:share:7532643396474167297/"
      },
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:activity:7532643399427080192/"
      }
    ],
    "featured": true
  },
  {
    "slug": "0450-enquiry-desk",
    "title": "0450 Enquiry Desk",
    "type": "challenge",
    "series": "Day 2",
    "date": "Nov 2026",
    "sort": 418,
    "status": "In progress",
    "summary": "An AI assistant that drafts the first reply to garage enquiries, sorts Gmail into 5 buckets, labels leads and saves drafts for review. Nothing is auto-sent. The same pattern now runs my Dharma Labs inbox.",
    "detail": "Update, 15 December 2026: my n8n trial ended, so I rebuilt the nine inbox workflows elsewhere. The inbox is now checked twice daily, at 10am and 4pm, and nothing sends without my approval. The first day of runs is still unproven.",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:activity:7532847568096206848/"
      },
      {
        "label": "Read the update ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:share:7538511133582729216/"
      }
    ],
    "featured": true
  },
  {
    "slug": "second-life",
    "title": "Second Life",
    "type": "challenge",
    "series": "Day 3",
    "date": "Nov 2026",
    "sort": 335,
    "status": "Shipped",
    "summary": "An 11-second 0450GARAGE ad made with free Krea and ElevenLabs credits.",
    "detail": "",
    "links": []
  },
  {
    "slug": "claude-workspace",
    "title": "Claude workspace",
    "type": "challenge",
    "series": "Day 4",
    "date": "Dec 2026",
    "sort": 340,
    "status": "Shipped",
    "summary": "A workspace with 5 connected tools, 7 built skills and 3 project briefs. Method in skills, context in projects.",
    "detail": "",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_buildinpublic-aiagents-claudeai-share-7533518693780058112-e4eD/"
      },
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:activity:7532713490378100736/"
      }
    ]
  },
  {
    "slug": "catch-up-and-checkpoint",
    "title": "Catch-up and checkpoint",
    "type": "challenge",
    "series": "Day 5",
    "date": "Dec 2026",
    "sort": 345,
    "status": "Checkpoint",
    "summary": "Finished Days 1 to 4, completed six quizzes, picked the strongest build and decided what stays. The strongest was the Day 2 Lead Desk, reused for the Dharma Labs inbox.",
    "detail": "",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_buildinpublic-aiagents-aiautomation-share-7533941525102170112-nDvs/"
      }
    ]
  },
  {
    "slug": "linkedin-rag-app",
    "title": "LinkedIn RAG app",
    "type": "challenge",
    "series": "Day 6",
    "date": "Dec 2026",
    "sort": 350,
    "status": "In progress",
    "summary": "A local app that drafts LinkedIn posts in my voice. Notes supply the facts, past posts supply the voice, and nothing leaves my laptop. It still doesn't post for me.",
    "detail": "",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:activity:7534629237014728704/"
      },
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_rag-buildinpublic-ai-share-7534180784463732736-Tf2w/"
      }
    ]
  },
  {
    "slug": "six-agents",
    "title": "Six agents",
    "type": "challenge",
    "series": "Day 7",
    "date": "Dec 2026",
    "sort": 355,
    "status": "Shipped",
    "summary": "Three agents on Claude for my networking and files, and three in n8n for Dharma Labs enquiries. Each has a goal, tools and a line it won't cross.",
    "detail": "Series overview: the six agents are listed individually under Agents in this archive, each with its own stop line.",
    "links": [
      {
        "label": "See the agents →",
        "url": "building.html?type=agents"
      },
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_buildinpublic-aiagents-claudeai-share-7534884516998447104-xTVA/"
      }
    ]
  },
  {
    "slug": "chief-of-staff",
    "title": "Chief of Staff",
    "type": "challenge",
    "series": "Bonus Day 8",
    "date": "Dec 2026",
    "sort": 360,
    "status": "Prototype",
    "summary": "Reads a request and routes it to research, lead scoring, enquiry logging, or a content-planning team of three angle agents. It has no tools of its own, and each specialist has a note on when to call it and when not to.",
    "detail": "Stop line: it only routes. Nothing it manages can send email, edit or delete, and the only write is one row added to the enquiry log. Fixed, and still rough: the planner used to skip one of its three angle agents. The content team is now its own workflow that always runs all three. But the news angle often finds nothing and the enquiry log is empty, so its plans lean on my own past work.",
    "links": []
  },
  {
    "slug": "inbox-triage",
    "title": "Inbox Triage",
    "type": "workbooks",
    "series": "Workbook 01",
    "date": "Dec 2026",
    "sort": 404,
    "status": "Prototype",
    "summary": "A Make scenario for 0450GARAGE. Gemini sorts an enquiry email and drafts a reply only when it is safe. Code checks it, and I send anything myself.",
    "detail": "Tested: four made-up emails: two drafts, two held with none. One fix overcorrected and a second rule fixed both. Reads a sheet, not Gmail.",
    "links": []
  },
  {
    "slug": "invoice-processing",
    "title": "Invoice Processing",
    "type": "workbooks",
    "series": "Workbook 02",
    "date": "Dec 2026",
    "sort": 408,
    "status": "Prototype",
    "summary": "A sheet-based invoice checker for 0450GARAGE. AI extracts the fields, code checks them, and I approve any payment myself.",
    "detail": "Tested: four made-up invoices, three held. My first check wrongly flagged the clean one over the word \"bank\". Not yet run through Make and Gemini.",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:share:7537405313784717312/"
      }
    ]
  },
  {
    "slug": "resume-screening",
    "title": "Resume Screening",
    "type": "workbooks",
    "series": "Workbook 03",
    "date": "Dec 2026",
    "sort": 410,
    "status": "Prototype",
    "summary": "A Make scenario for 0450GARAGE. Gemini 2.5 Flash extracts only what is in the text, a code check in Review flags gaps, and I read every result. Make never sends an offer or a rejection.",
    "detail": "Tested: four made-up resumes: one HIGH, two MEDIUM for human review, one LOW and not rejected. The first run for one candidate cut off with a parse error, and I re-ran all four. No real applications yet, and it reads a sheet, not an inbox.",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:activity:7537787746321551360/"
      }
    ]
  },
  {
    "slug": "parts-dealer-tracker",
    "title": "Parts-Dealer Tracker",
    "type": "workbooks",
    "series": "Workbook 04",
    "date": "Dec 2026",
    "sort": 400,
    "status": "Prototype",
    "summary": "A Make scenario for 0450GARAGE. Gemini drafts a parts enquiry per dealer from facts I have confirmed. A Review tab blocks prices and promises, and I send it myself.",
    "detail": "Tested: four made-up dealers: two drafts, two held for research. Two deliberately bad drafts were blocked. No real dealers yet.",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7536365953891250176/"
      }
    ]
  },
  {
    "slug": "meeting-notes",
    "title": "Meeting Notes",
    "type": "workbooks",
    "series": "Workbook 05",
    "date": "Dec 2026",
    "sort": 402,
    "status": "Prototype",
    "summary": "A Make scenario for 0450GARAGE. Gemini turns a call transcript into labelled notes, a Review tab flags unclear or sensitive parts, and I read them before sharing.",
    "detail": "Tested: one made-up call. The first run missed a to-do, and one added rule fixed it. A pasted transcript, not a recording.",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7536647472513863681/"
      }
    ]
  },
  {
    "slug": "seo-tracker",
    "title": "SEO Tracker",
    "type": "workbooks",
    "series": "Workbook 06",
    "date": "Dec 2026",
    "sort": 413,
    "status": "Prototype",
    "summary": "A Make scenario for 0450GARAGE. Gemini 2.5 Flash extracts only what is visible, a code check in Review flags sharp drops and missing fields, and I read every result. Make never publishes a page.",
    "detail": "Tested: five made-up checks on 13 December 2026, India, mobile: one sharp drop, one domain not found with no rank invented, and two first-run trend labels corrected on re-test. The domain is planned, not confirmed registered, so the checks used stand-ins.",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7538102020327780352/"
      }
    ]
  },
  {
    "slug": "executive-briefing",
    "title": "Executive Briefing",
    "type": "workbooks",
    "series": "Workbook 07",
    "date": "Dec 2026",
    "sort": 405,
    "status": "Prototype",
    "summary": "A Make scenario for 0450GARAGE. Gemini 2.5 Flash summarises only the items provided, a code check in Review flags major risks and uncertain sources, and I read it myself. Make never sends it.",
    "detail": "Tested: six made-up items, 10 to 13 December 2026. Feeds were merged, no prices or dates were invented, and an uncertain rumour stayed uncertain. No real RSS feeds are connected, and the weekly cadence is planned, not running.",
    "links": []
  },
  {
    "slug": "email-to-tasks",
    "title": "Email to Tasks",
    "type": "workbooks",
    "series": "Workbook 08",
    "date": "Dec 2026",
    "sort": 401,
    "status": "Prototype",
    "summary": "A Make scenario for 0450GARAGE. Gemini pulls a task from an email, a Review tab checks it, and only a clean one becomes a Notion task.",
    "detail": "Tested: four made-up emails: one task, one ignored, two held. My first check wrongly passed all four, so I moved the parsing into the sheet.",
    "links": []
  },
  {
    "slug": "feedback-analyser",
    "title": "Feedback Analyser",
    "type": "workbooks",
    "series": "Workbook 09",
    "date": "Dec 2026",
    "sort": 398,
    "status": "Prototype",
    "summary": "A Make scenario for 0450GARAGE. Gemini 2.5 Flash analyses only the comment provided, a code check in Review flags high urgency and human review, and I read the held ones. Make never replies, and the original comment is never edited.",
    "detail": "Tested: five made-up comments: two logged, three held for a person, including a safety comment. Nothing arrives on its own, I copy each comment in, and no live connection is built.",
    "links": []
  },
  {
    "slug": "ad-copy-generator",
    "title": "Ad Copy Generator",
    "type": "workbooks",
    "series": "Workbook 10",
    "date": "Dec 2026",
    "sort": 403,
    "status": "Prototype",
    "summary": "A Make scenario for 0450GARAGE. Gemini writes three ad options from a brief, a Review tab checks them, and I approve anything. Nothing is published.",
    "detail": "Tested: four made-up briefs. Invented claims stayed out, but Gemini called me an \"Expert\" until I added the word to my check. No live ads.",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7536980642874413069/"
      }
    ]
  },
  {
    "slug": "competitor-swot",
    "title": "Competitor SWOT",
    "type": "workbooks",
    "series": "Workbook 11",
    "date": "Dec 2026",
    "sort": 397,
    "status": "Prototype",
    "summary": "A Make scenario for 0450GARAGE. Gemini 2.5 Flash uses only the sources provided, a code check in Review flags claims-only runs, conflicts and low information, and I read every SWOT. Make never publishes it.",
    "detail": "Tested: two fictional workshops from made-up sources, with points labelled FACT, CLAIM or IMPLICATION. A conflicting staff count was left unknown, not picked as true. No real workshop or review yet.",
    "links": []
  },
  {
    "slug": "content-repurposing-engine",
    "title": "Content Repurposing Engine",
    "type": "workbooks",
    "series": "Workbook 12",
    "date": "Dec 2026",
    "sort": 399,
    "status": "Prototype",
    "summary": "A Make scenario for 0450GARAGE. Gemini drafts an Instagram and a LinkedIn version of an approved story, and a Review tab blocks prices, timelines and stock claims.",
    "detail": "Tested: made-up stories: one of three drafts passed and code blocked the other two. Blocked drafts still need regenerating by hand.",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:share:7536021938335518720/"
      },
      {
        "label": "Follow-up ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:share:7536360356487614464/"
      }
    ]
  },
  {
    "slug": "networking-drafter",
    "title": "Networking Drafter",
    "type": "agents",
    "series": "Nightly",
    "date": "Dec 2026",
    "sort": 370,
    "status": "Live",
    "summary": "Finds new intros in the GrowthSchool community that include a LinkedIn link and drafts a personal connection note for each.",
    "detail": "Stop line: it drafts. It never sends.",
    "links": []
  },
  {
    "slug": "networking-sender",
    "title": "Networking Sender",
    "type": "agents",
    "series": "Morning",
    "date": "Dec 2026",
    "sort": 370,
    "status": "Live",
    "summary": "Sends only the notes I've ticked, after checking the profile name matches. 13 connection requests so far, and I reviewed every note first.",
    "detail": "Stop line: it stops on a CAPTCHA or a weekly-limit warning.",
    "links": []
  },
  {
    "slug": "drive-organiser",
    "title": "Drive Organiser",
    "type": "agents",
    "series": "Weekly",
    "date": "Dec 2026",
    "sort": 370,
    "status": "In progress",
    "summary": "Sorts loose files in my Google Drive into 7 home folders. The Drive connector can refuse to move files it didn't create, so it still falls back to clicking through Drive.",
    "detail": "Stop line: it never deletes anything. It only lists what could be trashed.",
    "links": []
  },
  {
    "slug": "daily-research-agent",
    "title": "Daily Research Agent",
    "type": "agents",
    "series": "Daily · 10am",
    "date": "Dec 2026",
    "sort": 370,
    "status": "Prototype",
    "summary": "Finds the top 5 AI and small-business automation stories each morning and saves them as a draft email. Its first run invented stories because the search returned nothing, so it now uses only real results.",
    "detail": "Stop line: it saves a draft, never sends, and says so when it finds nothing real.",
    "links": []
  },
  {
    "slug": "lead-scoring-agent",
    "title": "Lead Scoring Agent",
    "type": "agents",
    "series": "Per enquiry",
    "date": "Dec 2026",
    "sort": 370,
    "status": "Prototype",
    "summary": "Scores each website enquiry out of 100, checks what is public about the business, and drafts a reply for me. The AI judges; code does the maths and applies the caps.",
    "detail": "Stop line: the draft comes to me only. It never contacts the lead.",
    "links": []
  },
  {
    "slug": "enquiry-logging-agent",
    "title": "Enquiry Logging Agent",
    "type": "agents",
    "series": "Per enquiry",
    "date": "Dec 2026",
    "sort": 370,
    "status": "Prototype",
    "summary": "Logs every enquiry as one row with urgency, category and a one-line summary. Code checks every field before anything is written.",
    "detail": "Stop line: insert-only, with no email actions at all.",
    "links": []
  },
  {
    "slug": "0450garage-support-agent",
    "title": "0450GARAGE Support Agent",
    "type": "agents",
    "series": "RAG",
    "date": "Nov 2026",
    "sort": 365,
    "status": "Prototype",
    "summary": "An agent that answers garage enquiries only from a policy document and hands off to a human when it isn't sure. It saves a draft reply and never sends on its own.",
    "detail": "",
    "links": []
  },
  {
    "slug": "ai-orchestrator-program-day-0",
    "title": "AI Orchestrator Program · Day 0",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 409,
    "status": "Note",
    "summary": "AI Orchestrator Program · Day 0: Write me a LinkedIn post",
    "detail": "",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:activity:7537738487270387712/"
      }
    ]
  },
  {
    "slug": "masai-ai-residency-session-3",
    "title": "Masai AI Residency, Session 3",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 407,
    "status": "Note",
    "summary": "Masai AI Residency, Session 3 (Lab): write the PRD before any code",
    "detail": "",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:share:7537200907269255169/"
      }
    ]
  },
  {
    "slug": "masai-ai-residency-session-2",
    "title": "Masai AI Residency, Session 2",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 390,
    "status": "Note",
    "summary": "Masai AI Residency, Session 2: hallucination, RAG limits and structured output",
    "detail": "",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_generativeai-rag-llm-share-7535704765138227201-E1wM/"
      }
    ]
  },
  {
    "slug": "7-day-ai-challenge-certificate",
    "title": "7-Day AI Challenge certificate",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 389,
    "status": "Note",
    "summary": "7-Day AI Challenge complete: certificate from GrowthSchool",
    "detail": "",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_buildinpublic-aiagents-growthschool-share-7535700037104812032-izqm/"
      },
      {
        "label": "Verify certificate",
        "url": "https://api.growthschool.io/certificate/1d3146b3-02fd-4b5c-810c-7648c38de068"
      }
    ]
  },
  {
    "slug": "masai-ai-residency-session-1",
    "title": "Masai AI Residency, Session 1",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 388,
    "status": "Note",
    "summary": "Masai AI Residency, Session 1: LLMs, agents and why long chains fail",
    "detail": "",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_buildinpublic-aiagents-generativeai-share-7535342093104259072--c92/"
      }
    ]
  },
  {
    "slug": "dharma-labs-gets-its-own-home",
    "title": "Dharma Labs gets its own home",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 387,
    "status": "Note",
    "summary": "Dharma Labs gets its own home: dharmalabs.in",
    "detail": "",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_buildinpublic-dharmalabs-aiagents-share-7534469485970411520-Y3ZP/"
      }
    ]
  },
  {
    "slug": "lab-3-gemini-agent-studio",
    "title": "Lab 3: Gemini Agent Studio",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 386,
    "status": "Note",
    "summary": "Lab 3: prototyping an assistant in Gemini Agent Studio",
    "detail": "",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_googlecloud-gemini-agentstudio-share-7534147574321205249-XCNv/"
      }
    ]
  },
  {
    "slug": "lab-1-google-cloud-and-gemini",
    "title": "Lab 1: Google Cloud and Gemini",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 385,
    "status": "Note",
    "summary": "Lab 1: Google Cloud Technical Series, hands-on with Gemini",
    "detail": "",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_buildinpublic-googlecloud-gemini-share-7533794923876327424-argE/"
      }
    ]
  },
  {
    "slug": "hands-on-ai-session",
    "title": "Hands-on AI session",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Nov 2026",
    "sort": 384,
    "status": "Note",
    "summary": "Hands-on AI session: specific prompts, skills and local models",
    "detail": "",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:activity:7533012669566668800/"
      }
    ]
  },
  {
    "slug": "welcome-to-dharma-labs",
    "title": "Welcome to Dharma Labs",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Nov 2026",
    "sort": 310,
    "status": "Note",
    "summary": "Where Dharma Labs started: documenting the journey in public.",
    "detail": "",
    "links": [
      {
        "label": "Read the story",
        "url": "story.html"
      }
    ]
  },
  {
    "slug": "the-day-the-job-ended",
    "title": "The day the job ended",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2025",
    "sort": 100,
    "status": "Note",
    "summary": "On December 19, 2025, after years of growing from Engineer to SDE II, my job ended without warning.",
    "detail": "",
    "links": [
      {
        "label": "Read the story",
        "url": "story.html"
      }
    ]
  },
  {
    "slug": "0450garage-site",
    "title": "0450GARAGE site",
    "type": "other",
    "series": "Brand",
    "date": "Dec 2026",
    "sort": 380,
    "status": "In progress",
    "summary": "The brand and web presence for the garage: services, process and builds.",
    "detail": "",
    "links": [
      {
        "label": "View build ↗",
        "url": "https://github.com/dharmatejav-lab/0450garage-restoration"
      }
    ]
  },
  {
    "slug": "accessories-assistant",
    "title": "Accessories Assistant",
    "type": "other",
    "series": "AI",
    "date": "Dec 2026",
    "sort": 381,
    "status": "In progress",
    "summary": "An AI assistant that helps riders and drivers find the right accessories.",
    "detail": "",
    "links": [
      {
        "label": "Follow along →",
        "url": "/#feed"
      }
    ]
  },
  {
    "slug": "masai-ai-residency-session-4",
    "title": "Masai AI Residency, Session 4",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 411,
    "status": "Note",
    "summary": "Masai AI Residency, Session 4: prompt first, spec later is the problem. Write the spec and PRD first, test extensibility, set explicit design rules, layer the architecture, get cardinality and schema right, plus Git basics.",
    "detail": "",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:share:7537448770272337920/"
      }
    ]
  },
  {
    "slug": "be10x-ai-tools-workshop",
    "title": "Be10x AI Tools workshop",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 412,
    "status": "Note",
    "summary": "Completed Be10x's one-day AI Tools workshop and received the certificate. A tool is only useful when it touches real work, not when it is collected.",
    "detail": "",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7537798478983446528/"
      }
    ]
  },
  {
    "slug": "dharma-labs-site-client-first",
    "title": "Dharma Labs site, client-first",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 414,
    "status": "Note",
    "summary": "Restructured dharmalabs.in so the home page leads with the offer for small businesses: services as outcomes, three honestly labelled proof builds, a filterable Building archive, a guardrails section and a short enquiry form with approval-first replies.",
    "detail": "Shipped as v2 after a PRD with before and after, the old site preserved as branch v1 and a preview approved before production. Pricing and contact questions were still open at posting, marked [CONFIRM] rather than invented.",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:share:7538154826610679808/"
      }
    ]
  },
  {
    "slug": "masai-ai-residency-session-5",
    "title": "Masai AI Residency, Session 5",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 415,
    "status": "Note",
    "summary": "Masai AI Residency, Session 5: Git for AI coding agents. Commit, push, clone, forks and pull requests, feature branches, fast-forward versus merge commits, and rebase first, then merge. The pull request stays a human gate.",
    "detail": "",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:share:7538230145254469632/"
      }
    ]
  },
  {
    "slug": "ai-orchestrator-program-day-1",
    "title": "AI Orchestrator Program · Day 1",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 416,
    "status": "Note",
    "summary": "Outskill AI Orchestrator Day 1: write the brief for the decision, make the AI show its working, and keep judgement in charge. One honest update a day for 7 days.",
    "detail": "",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:share:7538288007284469761/"
      }
    ]
  },
  {
    "slug": "chefcart",
    "title": "ChefCart — Masai Evaluation 1",
    "type": "other",
    "series": "Masai Evaluation 1",
    "date": "Dec 2026",
    "sort": 417,
    "status": "In progress",
    "summary": "A kitchen-appliances store built for Masai Evaluation 1 after the brief replaced the store I had prepared. Live with 31 appliances across 6 types, planned with a PRD before prompting.",
    "detail": "Tested: cart maths, the extended warranty, stock dropping 5 to 4 after an order, empty-cart checkout blocked, and a shopper getting 403 at admin. Admin add and edit tested on 19 December 2026. Submitted on 16 December 2026, with the live demo on 19 December.",
    "links": [
      {
        "label": "Try it live ↗",
        "url": "https://chefcart-sable.vercel.app/"
      },
      {
        "label": "Code",
        "url": "https://github.com/dharmatejav-lab/chefcart"
      },
      {
        "label": "Read the post: wrong store ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:share:7538087081965830144/"
      },
      {
        "label": "Read the post: built is not tested ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:share:7538436787401076737/"
      }
    ]
  }
,
  {
    "slug": "masai-ai-residency-session-6",
    "title": "Masai AI Residency, Session 6",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 419,
    "status": "Note",
    "summary": "Built Loomline, a clothing storefront, from a PRD: Next.js frontend, FastAPI and MongoDB backend, auth with hashed passwords, cart, checkout and orders checked step by step.",
    "detail": "Honest status: mock product data, deployment ran out of time, and payments are not built yet. Nothing takes real money.",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:share:7538595500216713216/"
      }
    ]
  },
  {
    "slug": "ai-orchestrator-program-day-2",
    "title": "AI Orchestrator Program · Day 2",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 420,
    "status": "Note",
    "summary": "Outskill AI Orchestrator Day 2: skills, connectors and plugins across Antigravity, Claude and ChatGPT. A model without tools is a chef without a kitchen.",
    "detail": "Connectors work through MCP and writing needs approval. A skill is a reusable markdown rulebook: repeat a task three times, make it a skill.",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:share:7538809927088324608/"
      }
    ]
  },
  {
    "slug": "ai-tinkerers-bengaluru-talk",
    "title": "AI Tinkerers Bengaluru talk",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 421,
    "status": "Note",
    "summary": "Main-stage speaker at AI Tinkerers Bengaluru on 17 December 2026, my first public talk: a chief of staff with stop lines. Everyone demos what their agent can do; I demoed what mine is not allowed to do.",
    "detail": "The stop lines: draft, don't send. Ask before sending, quoting, submitting, publishing or deleting. Never invent a fact, price or availability.",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:share:7538949768450977792/"
      }
    ]
  },
  {
    "slug": "ai-orchestrator-program-day-3",
    "title": "AI Orchestrator Program · Day 3",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 422,
    "status": "Note",
    "summary": "Outskill AI Orchestrator Day 3: three workflows in three tools, a churn dashboard, a strategy deck and a job search. A prompt gives one good output; a workflow gives the same output every time.",
    "detail": "Honest flaw: I build skills fast but do not always rerun them on a new case to prove they hold.",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:share:7539183830260428800/"
      }
    ]
  },
  {
    "slug": "ai-orchestrator-program-day-4",
    "title": "AI Orchestrator Program · Day 4",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 423,
    "status": "Note",
    "summary": "Outskill AI Orchestrator Day 4: image and video generation. Two 10-second clips became a 20-second ad.",
    "detail": "Brief, hooks and storyboard before generating. First three seconds to spark curiosity, a reusable character sheet for consistency, and validate at low resolution before spending video credits.",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:share:7539540497325805568/"
      }
    ]
  },
  {
    "slug": "ai-orchestrator-program-day-5",
    "title": "AI Orchestrator Program · Day 5",
    "type": "sessions",
    "series": "Sessions & notes",
    "date": "Dec 2026",
    "sort": 424,
    "status": "Note",
    "summary": "Outskill AI Orchestrator Day 5: vibe coding and voice agents, two website prototypes and one AI Mentor answering in chat and voice. A redesign that looks better but converts the same is decoration.",
    "detail": "Honest status: the combined app was still building when the session moved on.",
    "links": [
      {
        "label": "Read the post ↗",
        "url": "https://www.linkedin.com/feed/update/urn:li:share:7539898616560381952/"
      }
    ]
  }
];
