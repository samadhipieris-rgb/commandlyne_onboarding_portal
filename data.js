const COURSE = {
 "brand": "CommandLyne",
 "passMark": 0.7,
 "levels": [
  {
   "id": "l1",
   "name": "Level 1 — Beginner",
   "theme": "Foundations",
   "subtitle": "Understand the problem CommandLyne solves, what it is, and how it is built.",
   "blurb": "Before touching the product, understand why enterprises need governed AI, what CommandLyne is, and the architecture, memory and deployment models behind it. This level is conceptual — no setup required.",
   "groups": [
    {
     "id": "l1g1",
     "title": "The enterprise AI problem",
     "intro": "Why unmanaged AI is a risk, and what CommandLyne is.",
     "modules": [
      {
       "id": "l1m1",
       "title": "The current problem with enterprise AI",
       "tag": "Foundations",
       "duration": "6 min",
       "lesson": {
        "howHeading": "Concept walkthrough",
        "what": "AI is already inside enterprise workflows — employees summarise documents, write emails, generate code and automate tasks. But that usage is fragmented and unmanaged: different teams reach for Gemini, ChatGPT, Claude, OpenRouter or open-source models with no central oversight. Security leaders call this \"Shadow AI\" because it happens outside enterprise governance.",
        "why": "The problem is not that people use AI — it is that the organisation has no structured way to control, route, monitor and preserve that activity. Adoption grows faster than the company's ability to govern it, creating cost, security and knowledge-loss risks.",
        "benefits": [
         "No centralised visibility or control over which models are used",
         "No way to manage AI access by role or department",
         "Limited cost control across different providers",
         "Sensitive data can leak into unapproved tools",
         "Prompts, workflows and learned context are lost when employees leave",
         "No unified audit trail for AI-driven actions"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Fragmented adoption",
          "text": "Teams pick their own AI tools with no shared standard.",
          "img": "web/cert/p02_1_2048x927.png"
         },
         {
          "n": 2,
          "title": "Three friction points",
          "text": "Cost runs wild, memory resets daily, and answers stay siloed.",
          "img": "web/cert/p02_1_2048x927.png"
         },
         {
          "n": 3,
          "title": "Shadow AI",
          "text": "Unmanaged usage sits outside enterprise governance and audit.",
          "img": "web/cert/p02_1_2048x927.png"
         }
        ],
        "useCases": [
         {
          "role": "CISO",
          "text": "Cannot prove which data went into which model, so AI fails the next security review."
         },
         {
          "role": "CFO",
          "text": "Premium AI is billed across eight tools with no allocation — nobody owns the spend."
         },
         {
          "role": "Team lead",
          "text": "A departing employee takes their prompts and workflows with them; the team starts cold."
         }
        ]
       },
       "quiz": [
        {
         "q": "What do security leaders call unmanaged enterprise AI usage?",
         "options": [
          "Edge AI",
          "Shadow AI",
          "Open AI",
          "Grey AI"
         ],
         "answer": 1,
         "explain": "Unmanaged AI usage outside governance is commonly called \"Shadow AI\"."
        },
        {
         "q": "According to the plan, what is the real problem with enterprise AI today?",
         "options": [
          "Employees use AI at all",
          "There is no structured way to control, route, monitor and preserve AI activity",
          "AI is too slow",
          "Models are inaccurate"
         ],
         "answer": 1,
         "explain": "The issue is the lack of governance structure, not AI use itself."
        },
        {
         "q": "Which of these is a stated enterprise-level problem?",
         "options": [
          "Too many GPUs",
          "Loss of prompts and learned context when employees leave",
          "Free models only",
          "No internet access"
         ],
         "answer": 1,
         "explain": "Knowledge and workflow loss on employee departure is a core problem CommandLyne addresses."
        }
       ]
      },
      {
       "id": "l1m2",
       "title": "What is CommandLyne",
       "tag": "Foundations",
       "duration": "6 min",
       "lesson": {
        "howHeading": "Concept walkthrough",
        "what": "CommandLyne is an AI Orchestration Workspace: one governed workspace that lets enterprises control AI agents, models, memory, skills, workflows and integrations across teams. It is built on Google Cloud Platform, designed for enterprise companies, and maintains secure, production-grade reliability.",
        "why": "Instead of many disconnected AI tools, CommandLyne provides a single secure layer between your AI models and every tool your team uses — with governance, strict guardrails and world-class security built in.",
        "benefits": [
         "One governed workspace for agents, models, memory, skills and workflows",
         "Built on Google Cloud Platform",
         "Designed specifically for enterprise companies",
         "SOC 2 Type 2, ISO 27001:2022 and HIPAA-aligned compliance posture",
         "A single control layer between models and the tools teams use"
        ],
        "steps": [
         {
          "n": 1,
          "title": "One orchestration workspace",
          "text": "Agents, models, memory, skills, workflows and integrations in one place.",
          "img": "web/cert/p02_2_1350x752.png"
         },
         {
          "n": 2,
          "title": "The control layer",
          "text": "CommandLyne sits between your models and every tool your team uses.",
          "img": "web/cert/p04_1_1182x622.png"
         },
         {
          "n": 3,
          "title": "Enterprise foundations",
          "text": "Built on GCP, designed for enterprises, with enterprise-grade security.",
          "img": "web/cert/p03_1_1454x976.png"
         }
        ],
        "useCases": [
         {
          "role": "Executive",
          "text": "Gets one governed pane of glass instead of approving a dozen separate AI tools."
         },
         {
          "role": "IT admin",
          "text": "Manages models, access and integrations centrally rather than per app."
         },
         {
          "role": "Compliance",
          "text": "Points to SOC 2 / ISO / HIPAA alignment when AI use is questioned."
         }
        ]
       },
       "quiz": [
        {
         "q": "How is CommandLyne best described?",
         "options": [
          "A chatbot",
          "An AI Orchestration Workspace",
          "A model provider",
          "A spreadsheet tool"
         ],
         "answer": 1,
         "explain": "CommandLyne is positioned as an AI Orchestration Workspace."
        },
        {
         "q": "Which cloud is CommandLyne built on?",
         "options": [
          "AWS",
          "Azure",
          "Google Cloud Platform",
          "On-prem only"
         ],
         "answer": 2,
         "explain": "CommandLyne is built on Google Cloud Platform."
        },
        {
         "q": "Which compliance standards are highlighted?",
         "options": [
          "PCI only",
          "SOC 2 Type 2, ISO 27001:2022, HIPAA",
          "GDPR only",
          "None"
         ],
         "answer": 1,
         "explain": "The product highlights SOC 2 Type 2, ISO 27001:2022 and HIPAA compliance."
        }
       ]
      },
      {
       "id": "l1m3",
       "title": "Why we need it",
       "tag": "Foundations",
       "duration": "5 min",
       "lesson": {
        "howHeading": "Concept walkthrough",
        "what": "Enterprises require controlled AI adoption. CommandLyne exists to provide that control — turning scattered, ungoverned AI use into a managed capability with visibility, routing, monitoring and knowledge retention.",
        "why": "Without a control layer, every problem from Module 1 compounds: spend is invisible, data exposure grows, and institutional knowledge keeps walking out the door. A single governed workspace removes that risk while letting teams keep the productivity benefits of AI.",
        "benefits": [
         "Centralised visibility into all AI usage",
         "Policy-based control of models, access and cost",
         "Safe, governed connection of AI to business systems",
         "Retention of prompts, workflows and learned context",
         "A unified audit trail for AI-driven actions"
        ],
        "steps": [
         {
          "n": 1,
          "title": "From chaos to control",
          "text": "Replace many ungoverned tools with one governed workspace.",
          "img": "web/cert/p02_2_1350x752.png"
         },
         {
          "n": 2,
          "title": "Govern the layer",
          "text": "Apply guardrails, security and cost control in one place.",
          "img": "web/cert/p04_1_1182x622.png"
         },
         {
          "n": 3,
          "title": "Keep the knowledge",
          "text": "Preserve memory and workflows even as people change.",
          "img": "web/cert/p10_1_2048x1046.png"
         }
        ],
        "useCases": [
         {
          "role": "CISO",
          "text": "Brings AI inside the security perimeter with auditable controls."
         },
         {
          "role": "CFO",
          "text": "Gains a single, allocatable view of AI spend across teams."
         },
         {
          "role": "Operations",
          "text": "Standardises how AI connects to Workspace, Jira, GitHub and CRM."
         }
        ]
       },
       "quiz": [
        {
         "q": "What does CommandLyne fundamentally provide?",
         "options": [
          "Cheaper GPUs",
          "Controlled AI adoption",
          "A new LLM",
          "Free storage"
         ],
         "answer": 1,
         "explain": "CommandLyne exists to provide controlled AI adoption."
        },
        {
         "q": "Which is a direct benefit of a control layer?",
         "options": [
          "Invisible spend",
          "Unified audit trail for AI actions",
          "More shadow tools",
          "Slower models"
         ],
         "answer": 1,
         "explain": "A unified audit trail is a core benefit of governance."
        }
       ]
      },
      {
       "id": "l1m4",
       "title": "Benefits",
       "tag": "Foundations",
       "duration": "5 min",
       "lesson": {
        "howHeading": "Concept walkthrough",
        "what": "CommandLyne delivers measurable enterprise value: substantial productivity gains, lower cost through governance and smart routing, and a virtual chief-of-staff that learns your business across Finance, Marketing, Sales and HR.",
        "why": "Benefits are realised because orchestration, memory and integration are unified. The agent works across Google Workspace, CRM, Jira and enterprise systems, so post-call work, follow-ups and reporting happen automatically.",
        "benefits": [
         "60% to 100% productivity increase on routine work",
         "Substantially drives down cost through governance and routing",
         "A virtual chief-of-staff / assistant that learns your business",
         "Automation across Workspace, CRM, Jira and enterprise systems",
         "High switching costs and a single pane of glass for value"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Productivity uplift",
          "text": "Routine tasks across many tabs collapse into one assistant.",
          "img": "web/cert/p04_1_1182x622.png"
         },
         {
          "n": 2,
          "title": "Cost down",
          "text": "Governance and smart routing reduce premium-model spend.",
          "img": "web/cert/p23_1_2048x928.png"
         },
         {
          "n": 3,
          "title": "Business value",
          "text": "Finance, Marketing, Sales and HR all benefit from one layer.",
          "img": "web/cert/p04_1_1182x622.png"
         }
        ],
        "useCases": [
         {
          "role": "Sales",
          "text": "After a call the CRM is updated, a Jira ticket is created and a follow-up email is drafted automatically."
         },
         {
          "role": "HR",
          "text": "Routine policy and people queries are handled by a governed assistant."
         },
         {
          "role": "Finance",
          "text": "Reporting and analysis that took hours are produced in minutes."
         }
        ]
       },
       "quiz": [
        {
         "q": "What productivity range does the plan cite?",
         "options": [
          "5–10%",
          "60% to 100%",
          "200%",
          "No change"
         ],
         "answer": 1,
         "explain": "The plan cites a 60% to 100% productivity increase."
        },
        {
         "q": "CommandLyne is described as a virtual…",
         "options": [
          "GPU",
          "Chief of staff / assistant",
          "Firewall",
          "Database"
         ],
         "answer": 1,
         "explain": "It acts as a virtual chief of staff / assistant that learns the business."
        }
       ]
      }
     ]
    },
    {
     "id": "l1g2",
     "title": "What makes it different",
     "intro": "Uniqueness, who it is for, and how it compares.",
     "modules": [
      {
       "id": "l1m5",
       "title": "Key uniqueness — isolated VM",
       "tag": "Differentiation",
       "duration": "5 min",
       "lesson": {
        "howHeading": "Concept walkthrough",
        "what": "CommandLyne's defining difference is infrastructure-level isolation: a \"One User = One VM\" model. Each user or agent runs in its own dedicated Compute Engine VM, so execution, memory and permissions are separated rather than shared.",
        "why": "Most AI tools are shared SaaS. Isolation gives enterprises stronger control, clearer boundaries and reduced lateral-movement risk — users cannot reach other users' environments unless explicitly permitted.",
        "benefits": [
         "Dedicated runtime per user or agent — no shared execution context",
         "Memory and permissions separated by user, team or function",
         "Reduced lateral-movement and cross-instance leakage risk",
         "Strong tenant separation and controlled resource allocation",
         "Enterprise-grade deployment flexibility"
        ],
        "steps": [
         {
          "n": 1,
          "title": "One User = One VM",
          "text": "Each user/agent gets a dedicated, isolated Compute Engine VM.",
          "img": "web/cert/p06_1_2048x916.png"
         },
         {
          "n": 2,
          "title": "Separated execution",
          "text": "No shared memory or execution between isolated agents.",
          "img": "web/cert/p06_1_2048x916.png"
         },
         {
          "n": 3,
          "title": "Governed boundaries",
          "text": "Admins control which tools and memory scopes each user gets.",
          "img": "web/cert/p13_1_1378x942.png"
         }
        ],
        "useCases": [
         {
          "role": "Security architect",
          "text": "Designs per-user blast-radius limits instead of one shared tenant."
         },
         {
          "role": "Regulated team",
          "text": "Keeps sensitive workflows in an isolated VM with scoped permissions."
         },
         {
          "role": "Platform owner",
          "text": "Allocates resources per team without contention."
         }
        ]
       },
       "quiz": [
        {
         "q": "What isolation model does CommandLyne follow?",
         "options": [
          "Shared tenant",
          "One User = One VM",
          "Serverless only",
          "No isolation"
         ],
         "answer": 1,
         "explain": "The architecture follows a \"One User = One VM\" model."
        },
        {
         "q": "A key benefit of isolation is…",
         "options": [
          "Shared memory between users",
          "Reduced lateral-movement risk",
          "Lower security",
          "Public access"
         ],
         "answer": 1,
         "explain": "Isolation reduces lateral-movement and cross-instance risk."
        }
       ]
      },
      {
       "id": "l1m6",
       "title": "Target audience",
       "tag": "Differentiation",
       "duration": "4 min",
       "lesson": {
        "howHeading": "Concept walkthrough",
        "what": "CommandLyne is built for enterprise companies that need governed team AI execution — organisations structured as Company > Department > User, across functions like Finance, Marketing, Sales and HR, plus contact-centre and channel/partner scenarios.",
        "why": "These buyers need control, security and cost governance more than they need a consumer chatbot. The hierarchy and governance model maps directly onto how enterprises are organised.",
        "benefits": [
         "Enterprises needing governed, role-based AI",
         "Teams organised as Company > Department > User",
         "Contact centres needing a real-time agent assistant",
         "Channel/partner businesses wanting plug-and-play, high-ROI apps",
         "Functions across Finance, Marketing, Sales and HR"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Enterprise shape",
          "text": "Maps to Company > Department > User structures.",
          "img": "web/cert/p13_1_1378x942.png"
         },
         {
          "n": 2,
          "title": "Cross-functional",
          "text": "Finance, Marketing, Sales and HR all in scope.",
          "img": "web/cert/p04_1_1182x622.png"
         },
         {
          "n": 3,
          "title": "Channel value",
          "text": "Plug-and-play, high-ROI apps for partners.",
          "img": "web/cert/p04_1_1182x622.png"
         }
        ],
        "useCases": [
         {
          "role": "Enterprise IT",
          "text": "Rolls governed AI out department by department."
         },
         {
          "role": "Contact centre",
          "text": "Equips every agent with a real-time AI assistant and after-call automation."
         },
         {
          "role": "Partner/channel",
          "text": "Resells high-ROI AI apps on a single managed layer."
         }
        ]
       },
       "quiz": [
        {
         "q": "CommandLyne's best-fit buyer is…",
         "options": [
          "Individual hobbyists",
          "Enterprises needing governed team AI execution",
          "Gamers",
          "Students only"
         ],
         "answer": 1,
         "explain": "Best fit is governed team AI execution for enterprises."
        },
        {
         "q": "Which org structure does it map to?",
         "options": [
          "Flat, no roles",
          "Company > Department > User",
          "Single user",
          "Random"
         ],
         "answer": 1,
         "explain": "It maps to Company > Department > User hierarchies."
        }
       ]
      },
      {
       "id": "l1m11",
       "title": "Target market & competitor comparison",
       "tag": "Differentiation",
       "duration": "6 min",
       "lesson": {
        "howHeading": "Concept walkthrough",
        "what": "Against Manus, Gemini Enterprise and Claude Cowork, CommandLyne positions as a universal AI orchestration layer: browser-hosted or BYOC deployment, BYOK across Gemini/Claude/OpenAI, CLI + API + MCP + custom work, GCP runtime with enterprise controls — best fit for governed team AI execution.",
        "why": "Competitors are either a single-model assistant (Claude Cowork), a Google-native suite (Gemini Enterprise) or an autonomous-agent platform (Manus). CommandLyne's differentiation is model choice, open integrations and enterprise governance together.",
        "benefits": [
         "Product type: universal AI orchestration layer",
         "Deployment: browser-hosted or BYOC",
         "Model choice: BYOK — Gemini, Claude, OpenAI",
         "Integrations: CLI, API, MCP + custom work",
         "Security: GCP runtime + enterprise controls"
        ],
        "steps": [
         {
          "n": 1,
          "title": "The matrix",
          "text": "Compare product type, deployment, model choice, integrations and security.",
          "img": "web/cert/p12_1_2048x1174.png"
         },
         {
          "n": 2,
          "title": "vs Manus / Gemini / Cowork",
          "text": "Each competitor is narrower on model choice or openness.",
          "img": "web/cert/p12_1_2048x1174.png"
         },
         {
          "n": 3,
          "title": "Best fit",
          "text": "CommandLyne wins on governed team AI execution.",
          "img": "web/cert/p12_1_2048x1174.png"
         }
        ],
        "useCases": [
         {
          "role": "Buyer",
          "text": "Uses the matrix to justify CommandLyne over a single-model tool."
         },
         {
          "role": "Architect",
          "text": "Values BYOK + MCP + custom integrations over a closed system."
         },
         {
          "role": "CISO",
          "text": "Prefers GCP runtime with enterprise controls to endpoint-level tools."
         }
        ]
       },
       "quiz": [
        {
         "q": "What product type is CommandLyne in the comparison?",
         "options": [
          "Desktop assistant",
          "Universal AI orchestration layer",
          "Google AI suite",
          "Autonomous agent platform"
         ],
         "answer": 1,
         "explain": "It is positioned as a universal AI orchestration layer."
        },
        {
         "q": "Which model approach does CommandLyne take?",
         "options": [
          "Single model only",
          "BYOK: Gemini, Claude, OpenAI",
          "Manus-controlled stack",
          "No models"
         ],
         "answer": 1,
         "explain": "CommandLyne supports BYOK across Gemini, Claude and OpenAI."
        },
        {
         "q": "CommandLyne's best fit is…",
         "options": [
          "Individual power users",
          "Governed team AI execution",
          "Google-native companies only",
          "Premium autonomous agents"
         ],
         "answer": 1,
         "explain": "Its best fit is governed team AI execution."
        }
       ]
      }
     ]
    },
    {
     "id": "l1g3",
     "title": "Under the hood",
     "intro": "Product and technical architecture, memory, and deployment.",
     "modules": [
      {
       "id": "l1m7",
       "title": "Product architecture overview",
       "tag": "Architecture",
       "duration": "7 min",
       "lesson": {
        "howHeading": "Concept walkthrough",
        "what": "CommandLyne is structured as layers: an enterprise AI workspace layer, agent orchestration, multi-model configuration, a Codimite-built governance layer, secure GCP hosting, identity & access, secret management, audit & logging, an admin dashboard / control plane, a memory & skills layer, and an integration layer for Google APIs, Jira, GitHub, CRM and future MCP connectors.",
        "why": "Layering separates concerns: governance, model control, memory ownership, workflow automation, enterprise integration and infrastructure isolation are each first-class design principles rather than afterthoughts.",
        "benefits": [
         "A governed control plane users reach via a secure web dashboard",
         "Agent instances provisioned into isolated GCP runtimes",
         "Multi-model configuration and tool/permission control",
         "Memory ownership separated by user, team or function",
         "Integration layer spanning Google, Jira, GitHub, CRM and MCP"
        ],
        "steps": [
         {
          "n": 1,
          "title": "The layers",
          "text": "Workspace, orchestration, governance, hosting, identity and more.",
          "img": "web/cert/p04_1_1182x622.png"
         },
         {
          "n": 2,
          "title": "Control plane",
          "text": "Users authenticate and manage agents from the dashboard.",
          "img": "web/cert/p03_1_1454x976.png"
         },
         {
          "n": 3,
          "title": "Provisioning",
          "text": "Creating an instance triggers isolated GCP provisioning.",
          "img": "web/cert/p06_1_2048x916.png"
         }
        ],
        "useCases": [
         {
          "role": "Architect",
          "text": "Maps each requirement to a specific architecture layer."
         },
         {
          "role": "IT admin",
          "text": "Uses the dashboard as the single control plane for agents."
         },
         {
          "role": "Integrator",
          "text": "Plans connectors against the integration layer."
         }
        ]
       },
       "quiz": [
        {
         "q": "What acts as the control plane for users?",
         "options": [
          "A CLI only",
          "A secure web dashboard",
          "Email",
          "A mobile app only"
         ],
         "answer": 1,
         "explain": "Users access CommandLyne through a secure web dashboard that is the control plane."
        },
        {
         "q": "Which is a named architecture layer?",
         "options": [
          "Blockchain layer",
          "Codimite-built governance layer",
          "Mining layer",
          "Ad layer"
         ],
         "answer": 1,
         "explain": "The governance layer is built by Codimite and is a core layer."
        }
       ]
      },
      {
       "id": "l1m8",
       "title": "Technical architecture & flow",
       "tag": "Architecture",
       "duration": "8 min",
       "lesson": {
        "howHeading": "Concept walkthrough",
        "what": "The core engine and dashboard are built in Go (Golang) for performance, concurrency and reliable cloud deployment. CommandLyne runs on GCP Compute Engine VMs; the runtime can run inside a Docker container or as a native VM process, with local instance memory per agent and a strict isolation model.",
        "why": "Go was chosen for lightweight, high-speed, concurrent orchestration of many APIs and workflows with a small, auditable footprint — well suited to VM-based enterprise deployment where reliability matters as much as features.",
        "benefits": [
         "Go engine: fast, concurrent, resource-efficient, auditable",
         "GCP Compute Engine VMs with dedicated runtimes",
         "Optional Docker packaging or native process execution",
         "Local instance memory with no cross-instance leakage",
         "Eleven-step end-to-end provisioning and execution flow"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Why Go",
          "text": "Concurrency and a small, auditable runtime footprint.",
          "img": "web/cert/p06_1_2048x916.png"
         },
         {
          "n": 2,
          "title": "Inside the VM",
          "text": "Runtime runs agent workflows, tools and integrations in isolation.",
          "img": "web/cert/p06_1_2048x916.png"
         },
         {
          "n": 3,
          "title": "End-to-end flow",
          "text": "Sign in → create instance → provision VM → secure → active.",
          "img": "web/cert/p09_1_2048x683.png"
         }
        ],
        "useCases": [
         {
          "role": "Platform engineer",
          "text": "Understands the 11-step flow from sign-in to active isolated VM."
         },
         {
          "role": "Security",
          "text": "Confirms secrets and network boundaries are applied at provisioning."
         },
         {
          "role": "SRE",
          "text": "Plans for Docker or native runtime modes per requirement."
         }
        ]
       },
       "quiz": [
        {
         "q": "Which language powers the core engine and dashboard?",
         "options": [
          "Python",
          "Go (Golang)",
          "Java",
          "Ruby"
         ],
         "answer": 1,
         "explain": "CommandLyne uses Go for the core engine and dashboard layers."
        },
        {
         "q": "What compute does CommandLyne run on?",
         "options": [
          "Lambda only",
          "GCP Compute Engine VMs",
          "Bare metal only",
          "Browser only"
         ],
         "answer": 1,
         "explain": "It runs on Google Cloud Compute Engine virtual machines."
        },
        {
         "q": "In the flow, what happens right after a user creates an instance?",
         "options": [
          "Nothing",
          "The dashboard triggers GCP to provision a new VM",
          "The account is deleted",
          "A bill is paid"
         ],
         "answer": 1,
         "explain": "Creating an instance triggers GCP Compute Engine to provision a new VM."
        }
       ]
      },
      {
       "id": "l1m9",
       "title": "Memory architecture",
       "tag": "Architecture",
       "duration": "5 min",
       "lesson": {
        "howHeading": "Concept walkthrough",
        "what": "CommandLyne has three memory tiers. Short-Term (Daily) holds immediate context for today's tasks. Long-Term (Week) holds persistent rules, project guidelines and core preferences. Omni-Memory (Monthly) gives full retention of every interaction, decision and tool call, with a 90-day default retention.",
        "why": "You train CommandLyne once and its intelligence compounds over time. Tiered memory means the agent keeps useful context and learned workflows without losing governance boundaries — and that knowledge stays with the organisation, not the employee.",
        "benefits": [
         "Short-Term (Daily): immediate task and conversation context",
         "Long-Term (Week): persistent rules, guidelines and preferences",
         "Omni-Memory (Monthly): full retention, ~90-day default",
         "Intelligence that compounds the more you use it",
         "Organisation keeps the knowledge when people change"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Short-Term (Daily)",
          "text": "Immediate context for today's active tasks.",
          "img": "web/cert/p10_1_2048x1046.png"
         },
         {
          "n": 2,
          "title": "Long-Term (Week)",
          "text": "Persistent rules, project guidelines and preferences.",
          "img": "web/cert/p10_1_2048x1046.png"
         },
         {
          "n": 3,
          "title": "Omni-Memory (Monthly)",
          "text": "Full retention of interactions and tool calls, ~90 days.",
          "img": "web/cert/p10_1_2048x1046.png"
         }
        ],
        "useCases": [
         {
          "role": "Team lead",
          "text": "Encodes team rules once into Long-Term memory for consistent output."
         },
         {
          "role": "Analyst",
          "text": "Relies on Omni-Memory to recall decisions and tool calls from weeks ago."
         },
         {
          "role": "Onboarding",
          "text": "New hires inherit retained context instead of starting cold."
         }
        ]
       },
       "quiz": [
        {
         "q": "Which tier provides full retention with a ~90-day default?",
         "options": [
          "Short-Term (Daily)",
          "Long-Term (Week)",
          "Omni-Memory (Monthly)",
          "None"
         ],
         "answer": 2,
         "explain": "Omni-Memory (Monthly) gives full retention with a 90-day default."
        },
        {
         "q": "What does Long-Term (Week) memory hold?",
         "options": [
          "Today's chat only",
          "Persistent rules, guidelines and core preferences",
          "Nothing",
          "Billing data"
         ],
         "answer": 1,
         "explain": "Long-Term memory holds persistent rules, project guidelines and preferences."
        },
        {
         "q": "The key promise of the memory architecture is that intelligence…",
         "options": [
          "resets daily",
          "compounds over time",
          "is shared publicly",
          "is disabled"
         ],
         "answer": 1,
         "explain": "You train it once and its intelligence compounds over time."
        }
       ]
      },
      {
       "id": "l1m10",
       "title": "Deployment models",
       "tag": "Architecture",
       "duration": "5 min",
       "lesson": {
        "howHeading": "Concept walkthrough",
        "what": "There are three deployment models. Codimite Hosted: hosted and managed by Codimite with BYOK. Customer Hosted (BYOC + BYOK): you host CommandLyne in your own cloud and manage infrastructure, security and storage. Proof of Concept / Pilot: 10–20 users, short period, hosted in Codimite GCP, with BYOK.",
        "why": "Different organisations need different control/ownership trade-offs. The three models let a buyer start small with a pilot, validate value, then scale to fully managed or fully self-hosted with confidence.",
        "benefits": [
         "Codimite Hosted: Codimite handles infra, security and maintenance",
         "Customer Hosted: BYOC + BYOK, you own infra and storage",
         "Pilot: 10–20 users, short, Codimite GCP, BYOK",
         "BYOK = Bring Your Own AI Model API Key",
         "BYOC = Bring Your Own Cloud"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Codimite Hosted",
          "text": "Fully managed by Codimite, you bring your model key (BYOK).",
          "img": "web/cert/p11_1_2048x1130.png"
         },
         {
          "n": 2,
          "title": "Customer Hosted",
          "text": "BYOC + BYOK — you host and own the environment.",
          "img": "web/cert/p11_1_2048x1130.png"
         },
         {
          "n": 3,
          "title": "Pilot / PoC",
          "text": "Start with 10–20 users in Codimite GCP, then scale.",
          "img": "web/cert/p11_1_2048x1130.png"
         }
        ],
        "useCases": [
         {
          "role": "New customer",
          "text": "Runs a 10–20 user pilot to validate value before committing."
         },
         {
          "role": "Regulated enterprise",
          "text": "Chooses Customer Hosted (BYOC) to keep data in its own cloud."
         },
         {
          "role": "Fast adopter",
          "text": "Picks Codimite Hosted to avoid managing infrastructure."
         }
        ]
       },
       "quiz": [
        {
         "q": "What does BYOK stand for?",
         "options": [
          "Bring Your Own Kubernetes",
          "Bring Your Own AI Model API Key",
          "Buy Your Own Key",
          "Build Your Own Kernel"
         ],
         "answer": 1,
         "explain": "BYOK = Bring Your Own AI Model API Key."
        },
        {
         "q": "The Pilot model is for roughly how many users?",
         "options": [
          "1",
          "10 to 20",
          "500+",
          "Unlimited"
         ],
         "answer": 1,
         "explain": "The Proof of Concept / Pilot is for 10–20 users."
        },
        {
         "q": "In Customer Hosted (BYOC), who owns the infrastructure?",
         "options": [
          "Codimite",
          "The customer",
          "Google",
          "Nobody"
         ],
         "answer": 1,
         "explain": "In BYOC the customer hosts and owns infrastructure, security and storage."
        }
       ]
      }
     ]
    }
   ],
   "exam": {
    "title": "Level 1 Certification Exam — Beginner",
    "intro": "Ten questions on the problem, the product, its architecture, memory and deployment. Score 70% to earn your Beginner certificate.",
    "questions": [
     {
      "q": "What term describes unmanaged AI usage outside governance?",
      "options": [
       "Shadow AI",
       "Edge AI",
       "Open AI",
       "Dark AI"
      ],
      "answer": 0,
      "explain": "Shadow AI is unmanaged usage outside enterprise governance."
     },
     {
      "q": "CommandLyne is best described as a…",
      "options": [
       "Single chatbot",
       "AI Orchestration Workspace",
       "Model provider",
       "CRM"
      ],
      "answer": 1,
      "explain": "It is an AI Orchestration Workspace."
     },
     {
      "q": "Which cloud and language underpin CommandLyne?",
      "options": [
       "AWS + Python",
       "GCP + Go",
       "Azure + Java",
       "On-prem + Ruby"
      ],
      "answer": 1,
      "explain": "Built on GCP with a Go core engine."
     },
     {
      "q": "The isolation model is…",
      "options": [
       "Shared tenant",
       "One User = One VM",
       "Serverless",
       "None"
      ],
      "answer": 1,
      "explain": "One User = One VM isolation."
     },
     {
      "q": "Which is NOT one of the three memory tiers?",
      "options": [
       "Short-Term (Daily)",
       "Long-Term (Week)",
       "Omni-Memory (Monthly)",
       "Cold-Term (Yearly)"
      ],
      "answer": 3,
      "explain": "The tiers are Short-Term, Long-Term and Omni-Memory."
     },
     {
      "q": "Omni-Memory default retention is about…",
      "options": [
       "1 day",
       "7 days",
       "90 days",
       "Forever"
      ],
      "answer": 2,
      "explain": "Omni-Memory has a ~90-day default retention."
     },
     {
      "q": "Which deployment model uses BYOC + BYOK?",
      "options": [
       "Codimite Hosted",
       "Customer Hosted",
       "Pilot",
       "None"
      ],
      "answer": 1,
      "explain": "Customer Hosted uses BYOC + BYOK."
     },
     {
      "q": "Stated productivity increase range?",
      "options": [
       "5–10%",
       "60–100%",
       "exactly 50%",
       "none"
      ],
      "answer": 1,
      "explain": "The plan cites 60% to 100%."
     },
     {
      "q": "Which compliance set is highlighted?",
      "options": [
       "SOC 2 Type 2, ISO 27001:2022, HIPAA",
       "PCI only",
       "GDPR only",
       "None"
      ],
      "answer": 0,
      "explain": "SOC 2 Type 2, ISO 27001:2022 and HIPAA."
     },
     {
      "q": "Against competitors, CommandLyne's best fit is…",
      "options": [
       "Individual power users",
       "Governed team AI execution",
       "Google-native only",
       "Autonomous agents"
      ],
      "answer": 1,
      "explain": "Governed team AI execution is its best fit."
     }
    ]
   }
  },
  {
   "id": "l2",
   "name": "Level 2 — Pro",
   "theme": "Features & Capabilities",
   "subtitle": "Master CommandLyne's hierarchy, onboarding and every feature, hands-on.",
   "blurb": "Twenty feature areas, each with what it is, why it matters, key benefits, a step-by-step walkthrough, and use cases for three different roles. This is the practical, hands-on level.",
   "groups": [
    {
     "id": "l2g1",
     "title": "1. Hierarchy Architecture",
     "intro": "Three governance roles: Org Admin, Team Admin and Team Member.",
     "modules": [
      {
       "id": "l2m1a",
       "title": "Org Admin",
       "tag": "Hierarchy",
       "duration": "6 min",
       "lesson": {
        "what": "The Org Admin sits at the top of the CommandLyne hierarchy. From the org console they manage the whole organisation: manage org, allocate org cost, configure org-wide smart routing, create teams, add members, manage requests, view the Org Map and edit Org Settings.",
        "why": "Enterprises are organised as Company > Department > User. The Org Admin role maps to that top tier so a single owner can govern budget, routing and membership across every team rather than per tool.",
        "benefits": [
         "Manage the organisation and its teams",
         "Allocate org-wide AI cost / budget",
         "Configure default org smart routing",
         "Create teams, add members, manage join requests",
         "See the Org Map and control Org Settings"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open the org console",
          "text": "The Org Admin lands on the organisation control plane.",
          "img": "web/cert/p13_1_1378x942.png"
         },
         {
          "n": 2,
          "title": "Create teams & members",
          "text": "Spin up teams and assign members into the hierarchy.",
          "img": "web/cert/p13_1_1378x942.png"
         },
         {
          "n": 3,
          "title": "Set cost & routing",
          "text": "Allocate budget and the default smart-routing policy org-wide.",
          "img": "web/cert/p13_1_1378x942.png"
         }
        ],
        "useCases": [
         {
          "role": "Org Admin",
          "text": "Creates the Finance, Sales and HR teams and seeds each with members."
         },
         {
          "role": "CFO",
          "text": "Sets the organisation's weekly AI budget and lets it cascade to teams."
         },
         {
          "role": "IT owner",
          "text": "Approves join requests and keeps the Org Map accurate."
         }
        ]
       },
       "quiz": [
        {
         "q": "Which action is exclusive to the Org Admin?",
         "options": [
          "Send a chat",
          "Allocate org-wide cost and create teams",
          "Upload a file",
          "Open Canvas"
         ],
         "answer": 1,
         "explain": "Org cost allocation, team creation and org settings are Org Admin powers."
        },
        {
         "q": "Where does the Org Admin view the whole structure?",
         "options": [
          "Budget bar",
          "Org Map",
          "Chat tab",
          "Plus menu"
         ],
         "answer": 1,
         "explain": "The Org Map shows the organisation's structure."
        }
       ]
      },
      {
       "id": "l2m1b",
       "title": "Team Admin",
       "tag": "Hierarchy",
       "duration": "5 min",
       "lesson": {
        "what": "The Team Admin governs a single team: manage team, add or remove members, manage team cost, manage team smart routing, view the Team Map, edit Team Settings and delete the team. They operate within the limits set by the Org Admin.",
        "why": "Delegated governance keeps the Org Admin out of day-to-day team management while still enforcing org-level guardrails. Team Admins tune budget and routing for their team's real workload.",
        "benefits": [
         "Manage the team and its membership",
         "Add or remove team members",
         "Manage team cost within the org allocation",
         "Configure team-specific smart routing",
         "View the Team Map, edit settings, delete the team"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open the team view",
          "text": "The Team Admin manages their team's members and settings.",
          "img": "web/cert/p13_1_1378x942.png"
         },
         {
          "n": 2,
          "title": "Tune budget & routing",
          "text": "Adjust team budget and routing inside org limits.",
          "img": "web/cert/p13_1_1378x942.png"
         },
         {
          "n": 3,
          "title": "Manage membership",
          "text": "Add or remove members and maintain the Team Map.",
          "img": "web/cert/p13_1_1378x942.png"
         }
        ],
        "useCases": [
         {
          "role": "Team Admin",
          "text": "Adds two new analysts and assigns the team's smart-routing profile."
         },
         {
          "role": "Department head",
          "text": "Splits the allocated budget across the team's active agents."
         },
         {
          "role": "Ops lead",
          "text": "Removes a departing member and reassigns their workflows."
         }
        ]
       },
       "quiz": [
        {
         "q": "A Team Admin operates…",
         "options": [
          "Above the Org Admin",
          "Within limits set by the Org Admin",
          "With no limits",
          "Only as a viewer"
         ],
         "answer": 1,
         "explain": "Team Admins work within org-defined limits."
        },
        {
         "q": "Which is a Team Admin power?",
         "options": [
          "Set org-wide policy",
          "Add/remove team members and manage team cost",
          "Delete the organisation",
          "Change billing plan"
         ],
         "answer": 1,
         "explain": "Team membership and team cost are Team Admin responsibilities."
        }
       ]
      },
      {
       "id": "l2m1c",
       "title": "Team Member / User",
       "tag": "Hierarchy",
       "duration": "4 min",
       "lesson": {
        "what": "The Team Member (end user) uses CommandLyne day to day: they run agents, chat, build routines and use connectors under the policies their admins configured. They cannot modify budgets, smart routing or organisation policies.",
        "why": "End users get productivity without governance risk — they consume configured policies rather than change them, so guardrails hold automatically.",
        "benefits": [
         "Run agents, chat and execute workflows",
         "Use connectors and skills granted to them",
         "Operate inside configured budget and routing",
         "No access to modify policies or org/team settings",
         "Focus on work, not administration"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Sign in",
          "text": "The user reaches their assigned agent workspace.",
          "img": "web/cert/p13_1_1378x942.png"
         },
         {
          "n": 2,
          "title": "Do the work",
          "text": "Chat, run routines and use connectors.",
          "img": "web/cert/p14_1_2048x933.png"
         },
         {
          "n": 3,
          "title": "Stay in policy",
          "text": "Budgets and routing apply automatically.",
          "img": "web/cert/p14_1_2048x933.png"
         }
        ],
        "useCases": [
         {
          "role": "Analyst",
          "text": "Runs deep research within the team's budget without touching settings."
         },
         {
          "role": "Sales rep",
          "text": "Uses the CRM connector their admin enabled."
         },
         {
          "role": "New hire",
          "text": "Starts working immediately under inherited team policies."
         }
        ]
       },
       "quiz": [
        {
         "q": "What can an end user NOT do?",
         "options": [
          "Chat",
          "Modify budgets and org policies",
          "Run a workflow",
          "Use a connector"
         ],
         "answer": 1,
         "explain": "End users cannot modify budgets, routing or org policies."
        },
        {
         "q": "End users operate under…",
         "options": [
          "Their own rules",
          "Policies configured by admins",
          "No governance",
          "Public defaults"
         ],
         "answer": 1,
         "explain": "They consume admin-configured policies."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g2",
     "title": "2. Onboarding to CommandLyne",
     "intro": "Provision an agent VM, complete onboarding, and use the chat interface.",
     "modules": [
      {
       "id": "l2m2a",
       "title": "Setting up a VM / Agent",
       "tag": "Onboarding",
       "duration": "6 min",
       "lesson": {
        "what": "Onboarding begins by creating an agent instance. From the dashboard you create a new instance and CommandLyne provisions a dedicated Compute Engine VM for it — your isolated runtime.",
        "why": "Provisioning a dedicated VM per agent is what delivers the One User = One VM isolation: separated execution, memory and permissions from the very first step.",
        "benefits": [
         "Create an agent instance from the dashboard",
         "A dedicated GCP VM is provisioned for it",
         "Isolated runtime, memory and permissions",
         "Choose model provider and runtime settings",
         "Ready-to-use governed agent in minutes"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Create instance",
          "text": "Start a new agent from the dashboard.",
          "img": "web/cert/p13_1_1378x942.png"
         },
         {
          "n": 2,
          "title": "Provision VM",
          "text": "GCP provisions a dedicated, isolated VM.",
          "img": "web/cert/p13_1_1378x942.png"
         },
         {
          "n": 3,
          "title": "Activate",
          "text": "Secrets and boundaries applied; agent goes active.",
          "img": "web/cert/p14_1_2048x933.png"
         }
        ],
        "useCases": [
         {
          "role": "IT admin",
          "text": "Provisions an isolated agent for a new department."
         },
         {
          "role": "Team Admin",
          "text": "Stands up a dedicated agent for a regulated workflow."
         },
         {
          "role": "User",
          "text": "Gets a personal isolated agent ready to chat."
         }
        ]
       },
       "quiz": [
        {
         "q": "Creating an instance triggers…",
         "options": [
          "A support ticket",
          "Provisioning of a dedicated GCP VM",
          "An email",
          "Nothing"
         ],
         "answer": 1,
         "explain": "It provisions a dedicated Compute Engine VM."
        },
        {
         "q": "Each agent's runtime is…",
         "options": [
          "Shared",
          "Isolated",
          "Public",
          "Read-only"
         ],
         "answer": 1,
         "explain": "Each agent runs in an isolated runtime."
        }
       ]
      },
      {
       "id": "l2m2b",
       "title": "CommandLyne onboarding process",
       "tag": "Onboarding",
       "duration": "5 min",
       "lesson": {
        "what": "After the VM is ready, the guided onboarding walks you through connecting your model key (BYOK), choosing models, and basic agent configuration so the agent is usable straight away.",
        "why": "A structured onboarding means even non-technical users reach a working, governed agent without manual infrastructure steps.",
        "benefits": [
         "Guided, step-by-step first-run setup",
         "Connect your model key (BYOK)",
         "Pick primary and fallback models",
         "Confirm memory and tool defaults",
         "Finish with a working agent"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Welcome",
          "text": "Guided onboarding starts after provisioning.",
          "img": "web/cert/p13_1_1378x942.png"
         },
         {
          "n": 2,
          "title": "Connect model",
          "text": "Add your BYOK key and select models.",
          "img": "web/cert/p14_1_2048x933.png"
         },
         {
          "n": 3,
          "title": "Confirm",
          "text": "Review defaults and launch the agent.",
          "img": "web/cert/p14_1_2048x933.png"
         }
        ],
        "useCases": [
         {
          "role": "New customer",
          "text": "Completes onboarding without IT involvement."
         },
         {
          "role": "Admin",
          "text": "Standardises model choice during onboarding."
         },
         {
          "role": "User",
          "text": "Reaches a usable agent on first sign-in."
         }
        ]
       },
       "quiz": [
        {
         "q": "Onboarding connects which key type?",
         "options": [
          "SSH key",
          "BYOK model key",
          "License key",
          "Recovery key"
         ],
         "answer": 1,
         "explain": "You connect your own model API key (BYOK)."
        },
        {
         "q": "The onboarding goal is…",
         "options": [
          "A support call",
          "A working, governed agent",
          "A billing setup",
          "A new VM"
         ],
         "answer": 1,
         "explain": "It ends with a working governed agent."
        }
       ]
      },
      {
       "id": "l2m2c",
       "title": "Chat interface & multiple sessions",
       "tag": "Onboarding",
       "duration": "5 min",
       "lesson": {
        "what": "The chat interface is where you work with the agent. You can open the agent in another browser tab via its URL, and manage multiple chat sessions in parallel for different topics or tasks.",
        "why": "Multiple sessions keep distinct workstreams clean and let you open a focused agent tab alongside your other tools.",
        "benefits": [
         "Conversational interface to the agent",
         "Open the agent in a new tab via its URL",
         "Run multiple chat sessions in parallel",
         "Keep separate topics in separate sessions",
         "Switch context without losing history"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open chat",
          "text": "Start working with the agent in chat.",
          "img": "web/cert/p14_1_2048x933.png"
         },
         {
          "n": 2,
          "title": "New tab",
          "text": "Click the URL to open the agent in another tab.",
          "img": "web/cert/p14_1_2048x933.png"
         },
         {
          "n": 3,
          "title": "Many sessions",
          "text": "Run parallel sessions for different tasks.",
          "img": "web/cert/p14_1_2048x933.png"
         }
        ],
        "useCases": [
         {
          "role": "Analyst",
          "text": "Keeps research and reporting in separate sessions."
         },
         {
          "role": "Manager",
          "text": "Opens the agent in a side tab during meetings."
         },
         {
          "role": "Developer",
          "text": "Runs one session for code and one for tickets."
         }
        ]
       },
       "quiz": [
        {
         "q": "You can open the agent…",
         "options": [
          "Only in one place",
          "In another tab via its URL",
          "Only on mobile",
          "Only via API"
         ],
         "answer": 1,
         "explain": "The agent can be opened in another tab via its URL."
        },
        {
         "q": "Multiple chat sessions let you…",
         "options": [
          "Share one thread",
          "Keep separate topics in parallel",
          "Disable history",
          "Reduce models"
         ],
         "answer": 1,
         "explain": "Parallel sessions keep separate topics clean."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g3",
     "title": "3. Plus Menu (uploads)",
     "intro": "Bring images, voice, video and files into the conversation.",
     "modules": [
      {
       "id": "l2m3",
       "title": "Plus menu — upload image, voice, video, files",
       "tag": "Input",
       "duration": "5 min",
       "lesson": {
        "what": "The Plus (+) icon opens the input menu, letting you add multimodal context to the agent: upload an image, upload voice, upload video, or upload files.",
        "why": "Real work isn't text-only. Uploading images, audio, video and documents lets the agent reason over your actual material instead of a description of it.",
        "benefits": [
         "Upload images for visual context",
         "Upload voice for audio input",
         "Upload video for richer context",
         "Upload files / documents to work on",
         "One menu for all multimodal input"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open the Plus menu",
          "text": "Click + in the chat input.",
          "img": "web/cert/p14_1_2048x933.png"
         },
         {
          "n": 2,
          "title": "Pick a type",
          "text": "Choose image, voice, video or files.",
          "img": "web/cert/p14_1_2048x933.png"
         },
         {
          "n": 3,
          "title": "Send",
          "text": "The agent uses the uploaded context.",
          "img": "web/cert/p14_1_2048x933.png"
         }
        ],
        "useCases": [
         {
          "role": "Designer",
          "text": "Uploads a mockup image for the agent to critique."
         },
         {
          "role": "Analyst",
          "text": "Uploads a spreadsheet file for analysis."
         },
         {
          "role": "Support lead",
          "text": "Uploads a voice note to be transcribed and actioned."
         }
        ]
       },
       "quiz": [
        {
         "q": "The Plus menu lets you upload…",
         "options": [
          "Only text",
          "Image, voice, video and files",
          "Only images",
          "Nothing"
         ],
         "answer": 1,
         "explain": "It supports image, voice, video and file uploads."
        },
        {
         "q": "Why upload files?",
         "options": [
          "To delete them",
          "So the agent can work on your actual material",
          "To reduce memory",
          "To log out"
         ],
         "answer": 1,
         "explain": "Uploads give the agent real context to work on."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g4",
     "title": "4. Config (agent lifecycle)",
     "intro": "Update, restart, stop and delete agents — including the admin kill switch.",
     "modules": [
      {
       "id": "l2m4",
       "title": "Config — update, restart, stop, delete (kill switch)",
       "tag": "Lifecycle",
       "duration": "6 min",
       "lesson": {
        "what": "Config controls the agent lifecycle: Update Agent (apply new settings), Restart Agent, Stop Agent, and Delete Agent. Delete acts as a kill switch and is reserved for Org Admins and Team Admins.",
        "why": "Lifecycle control is core governance — admins must be able to apply changes, pause, or immediately terminate an agent if something goes wrong.",
        "benefits": [
         "Update Agent to apply new configuration",
         "Restart Agent to recover or refresh",
         "Stop Agent to pause execution",
         "Delete Agent — admin-only kill switch",
         "Lifecycle governance in one place"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Config",
          "text": "Access the agent's lifecycle controls.",
          "img": "web/cert/p14_1_2048x933.png"
         },
         {
          "n": 2,
          "title": "Update / restart",
          "text": "Apply new settings or restart the agent.",
          "img": "web/cert/p14_1_2048x933.png"
         },
         {
          "n": 3,
          "title": "Stop / delete",
          "text": "Pause, or use the admin kill switch to delete.",
          "img": "web/cert/p14_1_2048x933.png"
         }
        ],
        "useCases": [
         {
          "role": "Admin",
          "text": "Uses the kill switch to terminate a misbehaving agent."
         },
         {
          "role": "Team Admin",
          "text": "Restarts an agent after changing its model."
         },
         {
          "role": "User",
          "text": "Stops their agent when not in use to save budget."
         }
        ]
       },
       "quiz": [
        {
         "q": "The Delete Agent kill switch is available to…",
         "options": [
          "Everyone",
          "Org Admins and Team Admins",
          "End users only",
          "Nobody"
         ],
         "answer": 1,
         "explain": "Delete (kill switch) is reserved for Org and Team Admins."
        },
        {
         "q": "To apply new settings you…",
         "options": [
          "Delete the agent",
          "Update the agent",
          "Log out",
          "Upload a file"
         ],
         "answer": 1,
         "explain": "Update Agent applies new configuration."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g5",
     "title": "5. Budget Indicator",
     "intro": "See remaining AI budget and when it resets.",
     "modules": [
      {
       "id": "l2m5",
       "title": "Budget indicator & reset date",
       "tag": "Cost",
       "duration": "4 min",
       "lesson": {
        "what": "The budget indicator shows the agent's current AI budget and its reset date, so users always know how much spend remains in the current period.",
        "why": "Visible budget keeps AI cost predictable. Users self-regulate when they can see remaining budget and the reset date, and admins avoid surprise overspend.",
        "benefits": [
         "See remaining AI budget at a glance",
         "See the budget reset date",
         "Tie usage to weekly allocation",
         "Encourage self-regulation of spend",
         "Avoid surprise overspend"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Find the indicator",
          "text": "The budget bar shows current spend headroom.",
          "img": "web/cert/p14_1_2048x933.png"
         },
         {
          "n": 2,
          "title": "Check reset",
          "text": "See when the budget resets.",
          "img": "web/cert/p14_1_2048x933.png"
         },
         {
          "n": 3,
          "title": "Plan usage",
          "text": "Pace heavy tasks against remaining budget.",
          "img": "web/cert/p14_1_2048x933.png"
         }
        ],
        "useCases": [
         {
          "role": "User",
          "text": "Checks remaining budget before a large research run."
         },
         {
          "role": "Team Admin",
          "text": "Monitors how fast a team consumes its allocation."
         },
         {
          "role": "CFO",
          "text": "Relies on weekly reset to keep spend bounded."
         }
        ]
       },
       "quiz": [
        {
         "q": "The budget indicator shows…",
         "options": [
          "Only spend",
          "Remaining budget and the reset date",
          "Model names",
          "Logs"
         ],
         "answer": 1,
         "explain": "It shows remaining budget and the reset date."
        },
        {
         "q": "Why does visible budget help?",
         "options": [
          "It hides cost",
          "Users self-regulate and avoid overspend",
          "It disables agents",
          "It adds models"
         ],
         "answer": 1,
         "explain": "Visibility drives self-regulation and predictable cost."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g6",
     "title": "6. Tasks",
     "intro": "Run heavier, structured tasks such as Deep Research.",
     "modules": [
      {
       "id": "l2m6",
       "title": "Tasks — Deep Research",
       "tag": "Tasks",
       "duration": "6 min",
       "lesson": {
        "what": "The Tasks area runs heavier, structured jobs. Deep Research has the agent gather, synthesise and report across many sources for a thorough answer rather than a quick reply.",
        "why": "Some questions need depth, not speed. Deep Research trades a few minutes for a comprehensive, sourced result you can act on.",
        "benefits": [
         "Run structured, multi-step tasks",
         "Deep Research synthesises many sources",
         "Thorough, comprehensive output",
         "Better for analysis than quick chat",
         "Repeatable for recurring research needs"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Tasks",
          "text": "Choose a structured task type.",
          "img": "web/cert/p15_1_2048x931.png"
         },
         {
          "n": 2,
          "title": "Start Deep Research",
          "text": "Describe the question to investigate.",
          "img": "web/cert/p15_1_2048x931.png"
         },
         {
          "n": 3,
          "title": "Get the report",
          "text": "Receive a synthesised, sourced result.",
          "img": "web/cert/p15_1_2048x931.png"
         }
        ],
        "useCases": [
         {
          "role": "Analyst",
          "text": "Runs Deep Research on a market before a strategy meeting."
         },
         {
          "role": "Product manager",
          "text": "Compiles competitor analysis in one task."
         },
         {
          "role": "Consultant",
          "text": "Produces a sourced briefing for a client."
         }
        ]
       },
       "quiz": [
        {
         "q": "Deep Research is best for…",
         "options": [
          "One-word answers",
          "Thorough, multi-source synthesis",
          "Logging out",
          "Uploading files"
         ],
         "answer": 1,
         "explain": "It synthesises many sources into a thorough result."
        },
        {
         "q": "Tasks differ from quick chat because they are…",
         "options": [
          "Faster but shallow",
          "Structured and heavier",
          "Disabled",
          "Admin-only"
         ],
         "answer": 1,
         "explain": "Tasks run heavier, structured jobs."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g7",
     "title": "7. Routines",
     "intro": "Automate work with crons, workflows and triggers — set up by a prompt.",
     "modules": [
      {
       "id": "l2m7",
       "title": "Routines — crons, workflows, triggers",
       "tag": "Automation",
       "duration": "7 min",
       "lesson": {
        "what": "Routines automate recurring work and are set up simply by a prompt. They include Crons (scheduled runs), Workflows (multi-step sequences) and Triggers (event-based execution).",
        "why": "Automation turns one-off prompts into reliable, repeatable processes — the agent does the work on a schedule or in response to events, with no manual re-prompting.",
        "benefits": [
         "Set up routines with a natural-language prompt",
         "Crons run work on a schedule",
         "Workflows chain multiple steps",
         "Triggers fire on events",
         "Reliable, repeatable automation"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Describe it",
          "text": "Set up a routine with a prompt.",
          "img": "web/cert/p15_1_2048x931.png"
         },
         {
          "n": 2,
          "title": "Choose type",
          "text": "Pick a cron, workflow or trigger.",
          "img": "web/cert/p15_2_2048x926.png"
         },
         {
          "n": 3,
          "title": "Run automatically",
          "text": "The routine executes on schedule or event.",
          "img": "web/cert/p16_1_2048x931.png"
         }
        ],
        "useCases": [
         {
          "role": "Ops manager",
          "text": "Schedules a daily cron to compile a morning report."
         },
         {
          "role": "Sales lead",
          "text": "Builds a workflow: new deal → update CRM → draft follow-up."
         },
         {
          "role": "Support lead",
          "text": "Sets a trigger so new tickets are auto-triaged."
         }
        ]
       },
       "quiz": [
        {
         "q": "Routines are set up by…",
         "options": [
          "Writing code",
          "A natural-language prompt",
          "An admin only",
          "An API key"
         ],
         "answer": 1,
         "explain": "Routines are configured simply by a prompt."
        },
        {
         "q": "Which routine type is event-based?",
         "options": [
          "Cron",
          "Workflow",
          "Trigger",
          "Canvas"
         ],
         "answer": 2,
         "explain": "Triggers fire on events; crons are scheduled."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g8",
     "title": "8. Canvas",
     "intro": "Work on versioned artifacts you can roll back and fork.",
     "modules": [
      {
       "id": "l2m8",
       "title": "Canvas — artifacts, versioning & fork",
       "tag": "Workspace",
       "duration": "6 min",
       "lesson": {
        "what": "Canvas is a working surface for artifacts. Every change is saved automatically and versioned — open the version-history (clock) icon to view or restore earlier versions, roll back, and pin versions to keep. Fork copies a canvas into a new chat with clean memory, leaving the original untouched.",
        "why": "Versioning means you never lose work and can experiment safely. Forking gives the agent a clean memory when a chat stalls, usually producing better results.",
        "benefits": [
         "Artifacts saved and versioned automatically",
         "Restore or roll back to any earlier version",
         "Pin versions you want to keep",
         "Fork to branch into a new, clean-memory chat",
         "Old versions are never overwritten"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Edit an artifact",
          "text": "Changes are saved automatically.",
          "img": "web/cert/p16_1_2048x931.png"
         },
         {
          "n": 2,
          "title": "Open version history",
          "text": "Use the clock icon to view versions.",
          "img": "web/cert/p17_1_2048x927.png"
         },
         {
          "n": 3,
          "title": "Fork if stuck",
          "text": "Branch into a fresh chat to reset context.",
          "img": "web/cert/p17_1_2048x927.png"
         }
        ],
        "useCases": [
         {
          "role": "Writer",
          "text": "Rolls back a document to an earlier draft."
         },
         {
          "role": "Developer",
          "text": "Forks a canvas to try a different approach safely."
         },
         {
          "role": "Designer",
          "text": "Pins an approved version to protect it."
         }
        ]
       },
       "quiz": [
        {
         "q": "Canvas artifacts are…",
         "options": [
          "Never saved",
          "Versioned automatically",
          "Manual save only",
          "Admin-only"
         ],
         "answer": 1,
         "explain": "Every change is saved and versioned automatically."
        },
        {
         "q": "Fork is useful when…",
         "options": [
          "You want to delete",
          "A chat stalls and you want clean memory",
          "You log out",
          "You need an admin"
         ],
         "answer": 1,
         "explain": "Forking gives a clean-memory chat for better results."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g9",
     "title": "9. Connectors",
     "intro": "Connect Google Workspace, Google Cloud CLI, Google Admin Console and GitHub.",
     "modules": [
      {
       "id": "l2m9a",
       "title": "Google Workspace connector",
       "tag": "Connectors",
       "duration": "7 min",
       "lesson": {
        "what": "The Google Workspace connector links the agent to Gmail, Calendar, Drive, Docs, Spreadsheets, Google Slides, Chat and Meet, so the agent can read and act across your everyday tools.",
        "why": "Most enterprise work lives in Workspace. Connecting it lets the agent draft emails, schedule events, edit docs and build sheets in context instead of you copying data back and forth.",
        "benefits": [
         "One connector spanning core Workspace apps",
         "Gmail, Calendar, Drive, Docs, Sheets, Slides",
         "Also Google Chat and Meet",
         "Read and act within your real tools",
         "Governed, permission-scoped access"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Connectors",
          "text": "Choose Google Workspace.",
          "img": "web/cert/p17_1_2048x927.png"
         },
         {
          "n": 2,
          "title": "Authorise",
          "text": "Grant scoped Workspace access.",
          "img": "web/cert/p18_1_2048x929.png"
         },
         {
          "n": 3,
          "title": "Use it",
          "text": "Agent drafts mail, edits docs, builds sheets.",
          "img": "web/cert/p18_2_2048x406.png"
         }
        ],
        "useCases": [
         {
          "role": "Sales rep",
          "text": "Has the agent draft Gmail follow-ups and update a tracking sheet."
         },
         {
          "role": "Manager",
          "text": "Schedules Calendar events and Meet links from chat."
         },
         {
          "role": "Analyst",
          "text": "Pulls Drive docs into analysis without manual copy-paste."
         }
        ]
       },
       "quiz": [
        {
         "q": "The Workspace connector covers…",
         "options": [
          "Only Gmail",
          "Gmail, Calendar, Drive, Docs, Sheets, Slides, Chat, Meet",
          "Only Drive",
          "No Google apps"
         ],
         "answer": 1,
         "explain": "It spans the core Workspace apps including Chat and Meet."
        },
        {
         "q": "Connector access is…",
         "options": [
          "Unscoped",
          "Governed and permission-scoped",
          "Public",
          "Read-only always"
         ],
         "answer": 1,
         "explain": "Access is governed and permission-scoped."
        }
       ]
      },
      {
       "id": "l2m9b",
       "title": "Google Cloud CLI connector",
       "tag": "Connectors",
       "duration": "5 min",
       "lesson": {
        "what": "The Google Cloud CLI connector lets the agent run governed gcloud-style operations, bringing cloud actions into the agent's reach under controlled permissions.",
        "why": "Teams that operate on GCP can let the agent assist with cloud tasks directly, instead of switching to a terminal — within scoped, auditable permissions.",
        "benefits": [
         "Agent can run governed Cloud CLI operations",
         "Bring GCP actions into the chat workflow",
         "Permission-scoped and auditable",
         "Reduce manual terminal context-switching",
         "Fits cloud-operating teams"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Connectors",
          "text": "Choose Google Cloud CLI.",
          "img": "web/cert/p19_1_2048x928.png"
         },
         {
          "n": 2,
          "title": "Authorise",
          "text": "Grant scoped CLI permissions.",
          "img": "web/cert/p19_2_2048x930.png"
         },
         {
          "n": 3,
          "title": "Run",
          "text": "Agent executes governed cloud operations.",
          "img": "web/cert/p19_2_2048x930.png"
         }
        ],
        "useCases": [
         {
          "role": "DevOps",
          "text": "Lets the agent check resource status via the CLI connector."
         },
         {
          "role": "Platform engineer",
          "text": "Runs scoped cloud queries from chat."
         },
         {
          "role": "SRE",
          "text": "Audits CLI actions through logs."
         }
        ]
       },
       "quiz": [
        {
         "q": "The Cloud CLI connector enables…",
         "options": [
          "Email only",
          "Governed gcloud-style operations",
          "Slides",
          "Logging out"
         ],
         "answer": 1,
         "explain": "It enables governed Cloud CLI operations."
        },
        {
         "q": "CLI actions are…",
         "options": [
          "Unaudited",
          "Permission-scoped and auditable",
          "Public",
          "Disabled"
         ],
         "answer": 1,
         "explain": "They are scoped and auditable."
        }
       ]
      },
      {
       "id": "l2m9c",
       "title": "Google Admin Console connector",
       "tag": "Connectors",
       "duration": "5 min",
       "lesson": {
        "what": "The Google Admin Console connector links the agent to admin-level Workspace management, enabling governed administrative tasks within scoped permissions.",
        "why": "Admins can extend governed automation into Workspace administration, while keeping every action permission-scoped and logged.",
        "benefits": [
         "Connect to Google Admin Console",
         "Governed admin-level operations",
         "Permission-scoped administrative access",
         "Extend automation into Workspace admin",
         "Auditable admin actions"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Connectors",
          "text": "Choose Google Admin Console.",
          "img": "web/cert/p20_1_2048x924.png"
         },
         {
          "n": 2,
          "title": "Authorise",
          "text": "Grant scoped admin permissions.",
          "img": "web/cert/p20_1_2048x924.png"
         },
         {
          "n": 3,
          "title": "Manage",
          "text": "Agent assists with governed admin tasks.",
          "img": "web/cert/p20_1_2048x924.png"
         }
        ],
        "useCases": [
         {
          "role": "Workspace admin",
          "text": "Lets the agent assist with routine admin queries."
         },
         {
          "role": "IT lead",
          "text": "Keeps admin actions scoped and logged."
         },
         {
          "role": "Security",
          "text": "Reviews admin connector activity in audit logs."
         }
        ]
       },
       "quiz": [
        {
         "q": "This connector targets…",
         "options": [
          "GitHub",
          "Google Admin Console",
          "Jira",
          "Slack"
         ],
         "answer": 1,
         "explain": "It connects to the Google Admin Console."
        },
        {
         "q": "Admin connector actions are…",
         "options": [
          "Unrestricted",
          "Permission-scoped and auditable",
          "Anonymous",
          "Public"
         ],
         "answer": 1,
         "explain": "They are scoped and auditable."
        }
       ]
      },
      {
       "id": "l2m9d",
       "title": "GitHub connector",
       "tag": "Connectors",
       "duration": "5 min",
       "lesson": {
        "what": "The GitHub connector links the agent to your repositories so it can assist with code, issues and repository workflows under scoped permissions.",
        "why": "Engineering work centres on GitHub. Connecting it lets the agent read code, draft changes and manage issues in context, without leaving the workspace.",
        "benefits": [
         "Connect the agent to GitHub repositories",
         "Assist with code, issues and PR workflows",
         "Permission-scoped repository access",
         "Keep engineering work in one place",
         "Governed and auditable"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Connectors",
          "text": "Choose GitHub.",
          "img": "web/cert/p20_2_2048x928.png"
         },
         {
          "n": 2,
          "title": "Authorise",
          "text": "Grant scoped repository access.",
          "img": "web/cert/p21_1_2048x919.png"
         },
         {
          "n": 3,
          "title": "Work",
          "text": "Agent helps with code and issues.",
          "img": "web/cert/p21_1_2048x919.png"
         }
        ],
        "useCases": [
         {
          "role": "Developer",
          "text": "Has the agent summarise a PR and draft review comments."
         },
         {
          "role": "Eng manager",
          "text": "Tracks issues across repos from chat."
         },
         {
          "role": "QA",
          "text": "Files structured issues via the connector."
         }
        ]
       },
       "quiz": [
        {
         "q": "The GitHub connector helps with…",
         "options": [
          "Email",
          "Code, issues and repo workflows",
          "Slides",
          "Budget"
         ],
         "answer": 1,
         "explain": "It assists with code, issues and repository workflows."
        },
        {
         "q": "Repository access is…",
         "options": [
          "Unscoped",
          "Permission-scoped",
          "Public",
          "Read-only forever"
         ],
         "answer": 1,
         "explain": "Access is permission-scoped."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g10",
     "title": "10. Agent Settings",
     "intro": "Overview, General, Usage, Logging, Channels and Model Settings.",
     "modules": [
      {
       "id": "l2m10a",
       "title": "Settings — Overview",
       "tag": "Settings",
       "duration": "4 min",
       "lesson": {
        "what": "The Overview tab summarises the agent: its status, key configuration and health at a glance, the home base of agent settings.",
        "why": "A single overview lets users and admins confirm an agent's state without digging through every settings tab.",
        "benefits": [
         "At-a-glance agent status",
         "Summary of key configuration",
         "Quick health check",
         "Entry point to deeper settings",
         "Fast confirmation of state"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Settings",
          "text": "Land on the Overview tab.",
          "img": "web/cert/p22_1_2048x928.png"
         },
         {
          "n": 2,
          "title": "Review status",
          "text": "Check status and key configuration.",
          "img": "web/cert/p22_1_2048x928.png"
         },
         {
          "n": 3,
          "title": "Drill in",
          "text": "Jump to a specific settings area.",
          "img": "web/cert/p22_1_2048x928.png"
         }
        ],
        "useCases": [
         {
          "role": "User",
          "text": "Confirms the agent is active before starting work."
         },
         {
          "role": "Admin",
          "text": "Spot-checks configuration across agents."
         },
         {
          "role": "Support",
          "text": "Reads the overview when diagnosing an issue."
         }
        ]
       },
       "quiz": [
        {
         "q": "The Overview tab gives…",
         "options": [
          "Raw logs",
          "An at-a-glance agent summary",
          "Billing",
          "Nothing"
         ],
         "answer": 1,
         "explain": "It summarises agent status and configuration."
        },
        {
         "q": "Overview is best used to…",
         "options": [
          "Delete the agent",
          "Confirm state quickly",
          "Send email",
          "Fork canvas"
         ],
         "answer": 1,
         "explain": "It's for a quick confirmation of state."
        }
       ]
      },
      {
       "id": "l2m10b",
       "title": "Settings — General",
       "tag": "Settings",
       "duration": "4 min",
       "lesson": {
        "what": "The General tab holds core agent configuration such as naming and basic behaviour settings that define how the agent presents and operates.",
        "why": "Clear general settings keep agents identifiable and consistently configured across a team.",
        "benefits": [
         "Core agent identity and naming",
         "Basic behaviour configuration",
         "Consistent setup across agents",
         "Easy to find and edit",
         "Foundation for other settings"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open General",
          "text": "Go to the General settings tab.",
          "img": "web/cert/p22_2_2048x922.png"
         },
         {
          "n": 2,
          "title": "Edit basics",
          "text": "Set name and basic behaviour.",
          "img": "web/cert/p22_2_2048x922.png"
         },
         {
          "n": 3,
          "title": "Save",
          "text": "Apply via Update Agent.",
          "img": "web/cert/p22_2_2048x922.png"
         }
        ],
        "useCases": [
         {
          "role": "Admin",
          "text": "Names agents consistently per team convention."
         },
         {
          "role": "User",
          "text": "Adjusts basic agent behaviour."
         },
         {
          "role": "Team Admin",
          "text": "Standardises general settings across the team."
         }
        ]
       },
       "quiz": [
        {
         "q": "General settings cover…",
         "options": [
          "Audit exports",
          "Core identity and basic behaviour",
          "Smart routing only",
          "Billing"
         ],
         "answer": 1,
         "explain": "General holds core identity and basic behaviour."
        },
        {
         "q": "Changes apply when you…",
         "options": [
          "Log out",
          "Update the agent",
          "Delete it",
          "Fork it"
         ],
         "answer": 1,
         "explain": "Settings apply via Update Agent."
        }
       ]
      },
      {
       "id": "l2m10c",
       "title": "Settings — Usage",
       "tag": "Settings",
       "duration": "4 min",
       "lesson": {
        "what": "The Usage tab shows how much the agent is being used — consumption against budget so users and admins can monitor activity and cost.",
        "why": "Usage visibility ties day-to-day activity back to budget, supporting the cost-governance story.",
        "benefits": [
         "See agent usage and consumption",
         "Relate activity to budget",
         "Monitor cost trends",
         "Support governance decisions",
         "Inform routing/budget tuning"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Usage",
          "text": "Go to the Usage tab.",
          "img": "web/cert/p23_1_2048x928.png"
         },
         {
          "n": 2,
          "title": "Read consumption",
          "text": "See usage against budget.",
          "img": "web/cert/p23_1_2048x928.png"
         },
         {
          "n": 3,
          "title": "Act",
          "text": "Tune budget or routing if needed.",
          "img": "web/cert/p23_1_2048x928.png"
         }
        ],
        "useCases": [
         {
          "role": "Team Admin",
          "text": "Spots a high-usage agent and adjusts routing."
         },
         {
          "role": "CFO",
          "text": "Reviews usage trends across agents."
         },
         {
          "role": "User",
          "text": "Checks personal usage against budget."
         }
        ]
       },
       "quiz": [
        {
         "q": "The Usage tab shows…",
         "options": [
          "Only logs",
          "Consumption against budget",
          "Model code",
          "Connectors"
         ],
         "answer": 1,
         "explain": "It shows usage/consumption against budget."
        },
        {
         "q": "Usage data supports…",
         "options": [
          "Logging out",
          "Cost governance decisions",
          "Deleting agents",
          "Uploading files"
         ],
         "answer": 1,
         "explain": "It informs cost governance."
        }
       ]
      },
      {
       "id": "l2m10d",
       "title": "Settings — Logging",
       "tag": "Settings",
       "duration": "5 min",
       "lesson": {
        "what": "The Logging tab surfaces the agent's activity logs — prompt execution, tool usage, API calls and more — for review and troubleshooting.",
        "why": "Logs are the backbone of auditability. Accessible logging lets admins review actions, investigate issues and meet compliance needs.",
        "benefits": [
         "View prompt, tool and API logs",
         "Support troubleshooting",
         "Enable audit and review",
         "Trace agent actions",
         "Feed compliance processes"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Logging",
          "text": "Go to the Logging tab.",
          "img": "web/cert/p24_1_2048x845.png"
         },
         {
          "n": 2,
          "title": "Inspect entries",
          "text": "Review prompt, tool and API logs.",
          "img": "web/cert/p24_2_2048x853.png"
         },
         {
          "n": 3,
          "title": "Investigate",
          "text": "Trace a specific action.",
          "img": "web/cert/p24_2_2048x853.png"
         }
        ],
        "useCases": [
         {
          "role": "Security",
          "text": "Reviews logs during an investigation."
         },
         {
          "role": "Admin",
          "text": "Troubleshoots a failed workflow via logs."
         },
         {
          "role": "Compliance",
          "text": "Uses logs as an audit trail."
         }
        ]
       },
       "quiz": [
        {
         "q": "Logging surfaces…",
         "options": [
          "Only billing",
          "Prompt, tool and API activity",
          "Connectors only",
          "Nothing"
         ],
         "answer": 1,
         "explain": "It surfaces prompt execution, tool usage and API calls."
        },
        {
         "q": "Logs primarily enable…",
         "options": [
          "Faster models",
          "Audit and troubleshooting",
          "Cheaper budget",
          "More uploads"
         ],
         "answer": 1,
         "explain": "Logs enable audit and troubleshooting."
        }
       ]
      },
      {
       "id": "l2m10e",
       "title": "Settings — Channels (Telegram, Discord, Slack)",
       "tag": "Settings",
       "duration": "5 min",
       "lesson": {
        "what": "The Channels tab connects the agent to messaging platforms — Telegram, Discord and Slack — so users can interact with the agent where they already communicate.",
        "why": "Meeting users in their existing chat tools drives adoption and lets the agent participate in team conversations directly.",
        "benefits": [
         "Connect Telegram, Discord and Slack",
         "Interact with the agent in chat tools",
         "Bring AI into existing team channels",
         "Boost adoption via familiar surfaces",
         "Governed channel access"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Channels",
          "text": "Go to the Channels tab.",
          "img": "web/cert/p25_1_2048x919.png"
         },
         {
          "n": 2,
          "title": "Pick a platform",
          "text": "Connect Telegram, Discord or Slack.",
          "img": "web/cert/p25_1_2048x919.png"
         },
         {
          "n": 3,
          "title": "Chat there",
          "text": "Interact with the agent in that channel.",
          "img": "web/cert/p25_2_2048x929.png"
         }
        ],
        "useCases": [
         {
          "role": "Team lead",
          "text": "Adds the agent to a Slack channel for quick asks."
         },
         {
          "role": "Community manager",
          "text": "Runs the agent in Discord for the community."
         },
         {
          "role": "Ops",
          "text": "Uses Telegram alerts driven by the agent."
         }
        ]
       },
       "quiz": [
        {
         "q": "Channels supports…",
         "options": [
          "Email only",
          "Telegram, Discord and Slack",
          "GitHub",
          "Jira"
         ],
         "answer": 1,
         "explain": "It connects Telegram, Discord and Slack."
        },
        {
         "q": "Why use channels?",
         "options": [
          "To delete agents",
          "Interact where teams already chat",
          "To reduce logs",
          "To log out"
         ],
         "answer": 1,
         "explain": "It meets users in their existing chat tools."
        }
       ]
      },
      {
       "id": "l2m10f",
       "title": "Settings — Model Settings",
       "tag": "Settings",
       "duration": "6 min",
       "lesson": {
        "what": "Model Settings control the brains of the agent: the Provider profile (your model provider), Model Preferences (primary and fallback models), Additional APIs, and Voice configuration.",
        "why": "BYOK and multi-model choice live here. Configuring providers, preferences and fallbacks gives control over cost, quality and resilience.",
        "benefits": [
         "Provider profile for your model provider",
         "Model Preferences: primary and fallback",
         "Additional APIs for extra capabilities",
         "Voice configuration",
         "Core of BYOK and multi-model control"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Provider profile",
          "text": "Set your model provider (BYOK).",
          "img": "web/cert/p26_1_2048x982.png"
         },
         {
          "n": 2,
          "title": "Model preferences",
          "text": "Choose primary and fallback models.",
          "img": "web/cert/p27_1_2048x1014.png"
         },
         {
          "n": 3,
          "title": "APIs & voice",
          "text": "Add extra APIs and configure voice.",
          "img": "web/cert/p28_1_2048x997.png"
         }
        ],
        "useCases": [
         {
          "role": "Admin",
          "text": "Sets a cost-efficient primary with a premium fallback."
         },
         {
          "role": "Developer",
          "text": "Adds an additional API for a specialised task."
         },
         {
          "role": "Accessibility lead",
          "text": "Enables voice for hands-free interaction."
         }
        ]
       },
       "quiz": [
        {
         "q": "Model Preferences lets you set…",
         "options": [
          "Only one model",
          "Primary and fallback models",
          "Connectors",
          "Budgets"
         ],
         "answer": 1,
         "explain": "It sets primary and fallback models."
        },
        {
         "q": "BYOK is configured under…",
         "options": [
          "Channels",
          "Provider profile in Model Settings",
          "Logging",
          "Canvas"
         ],
         "answer": 1,
         "explain": "The provider profile (BYOK) lives in Model Settings."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g11",
     "title": "11. Integrations",
     "intro": "Connect business systems such as Jira and Bamboo HR.",
     "modules": [
      {
       "id": "l2m11a",
       "title": "Jira integration",
       "tag": "Integrations",
       "duration": "5 min",
       "lesson": {
        "what": "The Jira integration connects the agent to your Jira projects so it can create, read and update issues, and drive project workflows from chat.",
        "why": "Project work lives in Jira. Letting the agent manage issues directly removes copy-paste and keeps engineering and ops flowing.",
        "benefits": [
         "Connect the agent to Jira projects",
         "Create, read and update issues",
         "Drive project workflows from chat",
         "Reduce manual issue handling",
         "Governed, scoped access"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Integrations",
          "text": "Choose Jira.",
          "img": "web/cert/p29_1_2048x990.png"
         },
         {
          "n": 2,
          "title": "Authorise",
          "text": "Grant scoped Jira access.",
          "img": "web/cert/p30_1_2048x982.png"
         },
         {
          "n": 3,
          "title": "Work",
          "text": "Agent creates and updates issues.",
          "img": "web/cert/p30_1_2048x982.png"
         }
        ],
        "useCases": [
         {
          "role": "Eng manager",
          "text": "Has the agent open Jira tickets from a meeting summary."
         },
         {
          "role": "Ops lead",
          "text": "Updates issue status from chat."
         },
         {
          "role": "PM",
          "text": "Pulls sprint state into a report."
         }
        ]
       },
       "quiz": [
        {
         "q": "The Jira integration lets the agent…",
         "options": [
          "Send email",
          "Create and update issues",
          "Edit slides",
          "Log out"
         ],
         "answer": 1,
         "explain": "It creates, reads and updates Jira issues."
        },
        {
         "q": "Jira access is…",
         "options": [
          "Unscoped",
          "Governed and scoped",
          "Public",
          "Read-only forever"
         ],
         "answer": 1,
         "explain": "Access is governed and scoped."
        }
       ]
      },
      {
       "id": "l2m11b",
       "title": "Bamboo HR integration",
       "tag": "Integrations",
       "duration": "5 min",
       "lesson": {
        "what": "The Bamboo HR integration connects the agent to HR data and workflows in BambooHR, enabling governed HR queries and actions.",
        "why": "HR teams handle repetitive people queries. A governed integration lets the agent help while keeping sensitive HR data scoped and controlled.",
        "benefits": [
         "Connect the agent to BambooHR",
         "Governed HR queries and workflows",
         "Reduce repetitive HR admin",
         "Scoped access to sensitive data",
         "Auditable HR actions"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Integrations",
          "text": "Choose Bamboo HR.",
          "img": "web/cert/p30_1_2048x982.png"
         },
         {
          "n": 2,
          "title": "Authorise",
          "text": "Grant scoped HR access.",
          "img": "web/cert/p30_2_2048x989.png"
         },
         {
          "n": 3,
          "title": "Use it",
          "text": "Agent assists with governed HR tasks.",
          "img": "web/cert/p31_1_2048x985.png"
         }
        ],
        "useCases": [
         {
          "role": "HR manager",
          "text": "Lets the agent answer routine policy/leave queries."
         },
         {
          "role": "People ops",
          "text": "Pulls HR data into a report under scope."
         },
         {
          "role": "Team lead",
          "text": "Checks team info via the integration."
         }
        ]
       },
       "quiz": [
        {
         "q": "Bamboo HR integration targets…",
         "options": [
          "Code repos",
          "HR data and workflows",
          "Calendars",
          "Slides"
         ],
         "answer": 1,
         "explain": "It connects to HR data and workflows in BambooHR."
        },
        {
         "q": "Sensitive HR access is…",
         "options": [
          "Open to all",
          "Scoped and auditable",
          "Anonymous",
          "Public"
         ],
         "answer": 1,
         "explain": "Access is scoped and auditable."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g12",
     "title": "12. Capabilities",
     "intro": "Extend the agent with MCP servers and custom Skills.",
     "modules": [
      {
       "id": "l2m12a",
       "title": "Connect to MCP servers",
       "tag": "Capabilities",
       "duration": "6 min",
       "lesson": {
        "what": "The agent can connect to integrated MCP (Model Context Protocol) servers, extending its reach to new tools and data sources through a standard protocol.",
        "why": "MCP is the open standard for connecting agents to tools. Supporting MCP servers means CommandLyne can integrate a growing ecosystem without bespoke work per tool.",
        "benefits": [
         "Connect to integrated MCP servers",
         "Standard protocol for tools and data",
         "Extend agent capability without custom builds",
         "Tap a growing MCP ecosystem",
         "Governed connections"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Capabilities",
          "text": "Go to MCP servers.",
          "img": "web/cert/p31_1_2048x985.png"
         },
         {
          "n": 2,
          "title": "Connect",
          "text": "Add an integrated MCP server.",
          "img": "web/cert/p31_1_2048x985.png"
         },
         {
          "n": 3,
          "title": "Use",
          "text": "Agent gains the server's tools.",
          "img": "web/cert/p31_1_2048x985.png"
         }
        ],
        "useCases": [
         {
          "role": "Developer",
          "text": "Connects an MCP server to add a specialised tool."
         },
         {
          "role": "Platform owner",
          "text": "Standardises tool access via MCP."
         },
         {
          "role": "Analyst",
          "text": "Uses an MCP data source in research."
         }
        ]
       },
       "quiz": [
        {
         "q": "MCP stands for…",
         "options": [
          "Multi-Cloud Platform",
          "Model Context Protocol",
          "Managed Compute Plane",
          "My Custom Page"
         ],
         "answer": 1,
         "explain": "MCP is the Model Context Protocol."
        },
        {
         "q": "Connecting MCP servers lets the agent…",
         "options": [
          "Log out",
          "Reach new tools via a standard protocol",
          "Delete data",
          "Reduce models"
         ],
         "answer": 1,
         "explain": "MCP extends the agent to new tools/data via a standard."
        }
       ]
      },
      {
       "id": "l2m12b",
       "title": "Skills — custom agent skills",
       "tag": "Capabilities",
       "duration": "6 min",
       "lesson": {
        "what": "Skills are custom agent capabilities you define, packaging instructions and behaviour the agent can reuse for specific tasks.",
        "why": "Custom skills encode your way of working once, so the agent performs specialised tasks consistently instead of being re-prompted each time.",
        "benefits": [
         "Define custom, reusable agent skills",
         "Encode specialised task behaviour",
         "Consistent results across runs",
         "Reduce repeated prompting",
         "Build a library of capabilities"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Skills",
          "text": "Go to the Skills area.",
          "img": "web/cert/p31_2_2048x989.png"
         },
         {
          "n": 2,
          "title": "Define a skill",
          "text": "Package instructions and behaviour.",
          "img": "web/cert/p31_2_2048x989.png"
         },
         {
          "n": 3,
          "title": "Reuse",
          "text": "Invoke the skill for that task.",
          "img": "web/cert/p31_2_2048x989.png"
         }
        ],
        "useCases": [
         {
          "role": "Analyst",
          "text": "Builds a skill for a recurring report format."
         },
         {
          "role": "Support lead",
          "text": "Encodes a triage skill for tickets."
         },
         {
          "role": "Developer",
          "text": "Creates a code-review skill."
         }
        ]
       },
       "quiz": [
        {
         "q": "Skills are…",
         "options": [
          "Built-in only",
          "Custom, reusable agent capabilities",
          "Logs",
          "Connectors"
         ],
         "answer": 1,
         "explain": "Skills are custom, reusable capabilities you define."
        },
        {
         "q": "Why use a skill?",
         "options": [
          "To log out",
          "Consistent specialised behaviour without re-prompting",
          "To delete data",
          "To reduce budget"
         ],
         "answer": 1,
         "explain": "Skills give consistent results and cut repeated prompting."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g13",
     "title": "13. Browser Automation",
     "intro": "Let the agent operate a browser to complete web tasks.",
     "modules": [
      {
       "id": "l2m13",
       "title": "Browser automation",
       "tag": "Automation",
       "duration": "5 min",
       "lesson": {
        "what": "The browser automation feature lets the agent operate a web browser — navigating sites and completing web-based tasks on your behalf within governed boundaries.",
        "why": "Many tasks have no API. Browser automation lets the agent handle them directly on the web, expanding what it can do end to end.",
        "benefits": [
         "Agent navigates and acts in a browser",
         "Complete web tasks without an API",
         "Extend automation to any site",
         "Governed, permission-scoped execution",
         "Useful for repetitive web work"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Enable it",
          "text": "Turn on browser automation.",
          "img": "web/cert/p33_1_2048x935.png"
         },
         {
          "n": 2,
          "title": "Describe the task",
          "text": "Tell the agent the web task.",
          "img": "web/cert/p33_1_2048x935.png"
         },
         {
          "n": 3,
          "title": "Run",
          "text": "Agent completes it in the browser.",
          "img": "web/cert/p33_1_2048x935.png"
         }
        ],
        "useCases": [
         {
          "role": "Ops",
          "text": "Automates a repetitive web data-entry task."
         },
         {
          "role": "Researcher",
          "text": "Has the agent gather data from sites without APIs."
         },
         {
          "role": "Admin",
          "text": "Automates a routine portal workflow."
         }
        ]
       },
       "quiz": [
        {
         "q": "Browser automation lets the agent…",
         "options": [
          "Only chat",
          "Operate a browser to do web tasks",
          "Edit slides",
          "Log out"
         ],
         "answer": 1,
         "explain": "It lets the agent operate a browser for web tasks."
        },
        {
         "q": "It's most valuable when…",
         "options": [
          "An API exists",
          "No API is available",
          "Logging out",
          "Reducing models"
         ],
         "answer": 1,
         "explain": "It shines for tasks with no API."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g14",
     "title": "14. Team Skills",
     "intro": "Share skills across a whole team.",
     "modules": [
      {
       "id": "l2m14",
       "title": "Team skills",
       "tag": "Capabilities",
       "duration": "5 min",
       "lesson": {
        "what": "Team Skills extend custom skills to the team level — shared capabilities every team member can use, so good skills aren't trapped with one person.",
        "why": "Sharing skills across the team standardises quality and spreads best practice, reinforcing that knowledge belongs to the organisation, not the individual.",
        "benefits": [
         "Share skills across the whole team",
         "Standardise quality and best practice",
         "Avoid one-person knowledge silos",
         "Reuse proven capabilities team-wide",
         "Org keeps the knowledge"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Team Skills",
          "text": "Go to the team skills area.",
          "img": "web/cert/p33_1_2048x935.png"
         },
         {
          "n": 2,
          "title": "Share a skill",
          "text": "Publish a skill to the team.",
          "img": "web/cert/p33_1_2048x935.png"
         },
         {
          "n": 3,
          "title": "Reuse",
          "text": "Members invoke the shared skill.",
          "img": "web/cert/p34_1_2048x928.png"
         }
        ],
        "useCases": [
         {
          "role": "Team Admin",
          "text": "Publishes a reporting skill for the whole team."
         },
         {
          "role": "Member",
          "text": "Uses a shared skill instead of building their own."
         },
         {
          "role": "New hire",
          "text": "Inherits the team's proven skills on day one."
         }
        ]
       },
       "quiz": [
        {
         "q": "Team Skills are…",
         "options": [
          "Personal only",
          "Shared across the team",
          "Admin-only logs",
          "Connectors"
         ],
         "answer": 1,
         "explain": "They are skills shared across the team."
        },
        {
         "q": "A benefit of team skills is…",
         "options": [
          "Knowledge silos",
          "Standardised best practice",
          "Slower work",
          "Fewer models"
         ],
         "answer": 1,
         "explain": "They standardise best practice across the team."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g15",
     "title": "15. Policies",
     "intro": "Weekly budget allocation and smart routing — governed by a clear hierarchy.",
     "modules": [
      {
       "id": "l2m15",
       "title": "Policies — budget & smart routing (coming soon)",
       "tag": "Governance",
       "duration": "6 min",
       "lesson": {
        "what": "Policies cover weekly AI budget allocation and Smart Routing, governed hierarchically. The Org Admin sets organisation-wide budget and the default Smart Routing policy; the Team Admin manages team budget allocation and team Smart Routing within those limits; team members use the policies but cannot modify them. Note: this feature is currently available only in staging and is not yet in production — step-by-step configuration and UI screenshots will be added once it ships.",
        "why": "Hierarchical policy ensures proper governance: spend and routing are controlled top-down, so the organisation stays within budget and routes AI work to the right models automatically.",
        "benefits": [
         "Weekly AI budget allocation",
         "Smart Routing of AI work to the right models",
         "Org Admin sets org-wide budget and default routing",
         "Team Admin manages team allocation within limits",
         "End users consume but cannot modify policies"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Org policy",
          "text": "Org Admin sets org budget and default routing.",
          "img": "web/cert/p13_1_1378x942.png"
         },
         {
          "n": 2,
          "title": "Team allocation",
          "text": "Team Admin allocates budget and routing per team.",
          "img": "web/cert/p13_1_1378x942.png"
         },
         {
          "n": 3,
          "title": "Coming soon",
          "text": "Full config + screenshots arrive after production launch.",
          "img": "web/cert/p13_1_1378x942.png"
         }
        ],
        "useCases": [
         {
          "role": "Org Admin",
          "text": "Sets the organisation's weekly AI budget and default routing."
         },
         {
          "role": "Team Admin",
          "text": "Allocates a slice of budget and tunes team routing."
         },
         {
          "role": "End user",
          "text": "Works under the configured policies without changing them."
         }
        ]
       },
       "quiz": [
        {
         "q": "Who sets organisation-wide budget and default Smart Routing?",
         "options": [
          "End users",
          "The Org Admin",
          "Any member",
          "Nobody"
         ],
         "answer": 1,
         "explain": "The Org Admin configures org-wide budget and default routing."
        },
        {
         "q": "The Policies feature is currently…",
         "options": [
          "In production",
          "Only in staging, not yet in production",
          "Removed",
          "Free only"
         ],
         "answer": 1,
         "explain": "It is in staging and not yet deployed to production."
        },
        {
         "q": "Can end users modify policies?",
         "options": [
          "Yes",
          "No",
          "Only budgets",
          "Only routing"
         ],
         "answer": 1,
         "explain": "End users use policies but cannot modify them."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g16",
     "title": "16. Remote Agents",
     "intro": "Operate agents that run remotely.",
     "modules": [
      {
       "id": "l2m16",
       "title": "Remote agents",
       "tag": "Agents",
       "duration": "5 min",
       "lesson": {
        "what": "Remote Agents let you run and coordinate agents that operate remotely, extending CommandLyne's orchestration beyond a single local context.",
        "why": "Distributed work needs distributed agents. Remote agents let orchestration span environments while staying under central governance.",
        "benefits": [
         "Run agents remotely",
         "Coordinate distributed execution",
         "Extend orchestration beyond one context",
         "Central governance over remote agents",
         "Scale across environments"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Remote Agents",
          "text": "Go to the remote agents area.",
          "img": "web/cert/p33_1_2048x935.png"
         },
         {
          "n": 2,
          "title": "Configure",
          "text": "Set up a remote agent.",
          "img": "web/cert/p34_1_2048x928.png"
         },
         {
          "n": 3,
          "title": "Coordinate",
          "text": "Orchestrate it under central control.",
          "img": "web/cert/p34_1_2048x928.png"
         }
        ],
        "useCases": [
         {
          "role": "Platform owner",
          "text": "Runs agents across multiple environments."
         },
         {
          "role": "Ops",
          "text": "Coordinates remote execution centrally."
         },
         {
          "role": "Admin",
          "text": "Governs remote agents from one console."
         }
        ]
       },
       "quiz": [
        {
         "q": "Remote agents enable…",
         "options": [
          "Only local runs",
          "Remote, distributed execution",
          "Logging out",
          "Slides"
         ],
         "answer": 1,
         "explain": "They run and coordinate agents remotely."
        },
        {
         "q": "Remote agents stay under…",
         "options": [
          "No control",
          "Central governance",
          "Public access",
          "Read-only"
         ],
         "answer": 1,
         "explain": "They remain under central governance."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g17",
     "title": "17. Skill Marketplace",
     "intro": "Discover and add pre-built skills.",
     "modules": [
      {
       "id": "l2m17",
       "title": "Skill marketplace",
       "tag": "Capabilities",
       "duration": "5 min",
       "lesson": {
        "what": "The Skill Marketplace is where you discover and add pre-built skills to your agent, accelerating capability without building everything yourself.",
        "why": "A marketplace turns capability into something you can browse and adopt, so teams get value faster from proven, shareable skills.",
        "benefits": [
         "Browse pre-built skills",
         "Add skills to your agent quickly",
         "Accelerate capability adoption",
         "Benefit from shared, proven skills",
         "Grow the agent over time"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Marketplace",
          "text": "Go to the Skill Marketplace.",
          "img": "web/cert/p34_1_2048x928.png"
         },
         {
          "n": 2,
          "title": "Browse",
          "text": "Find a skill you need.",
          "img": "web/cert/p34_2_2048x929.png"
         },
         {
          "n": 3,
          "title": "Add",
          "text": "Install it to your agent.",
          "img": "web/cert/p34_2_2048x929.png"
         }
        ],
        "useCases": [
         {
          "role": "User",
          "text": "Adds a ready-made skill instead of building one."
         },
         {
          "role": "Team Admin",
          "text": "Curates marketplace skills for the team."
         },
         {
          "role": "New hire",
          "text": "Discovers useful skills quickly."
         }
        ]
       },
       "quiz": [
        {
         "q": "The Skill Marketplace lets you…",
         "options": [
          "Delete agents",
          "Discover and add pre-built skills",
          "Send email",
          "View logs"
         ],
         "answer": 1,
         "explain": "It's where you discover and add pre-built skills."
        },
        {
         "q": "Its main value is…",
         "options": [
          "Slower setup",
          "Faster capability adoption",
          "Fewer models",
          "Less memory"
         ],
         "answer": 1,
         "explain": "It accelerates adopting capability."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g18",
     "title": "18. Feedback",
     "intro": "Send feedback to improve the product.",
     "modules": [
      {
       "id": "l2m18",
       "title": "Feedback",
       "tag": "Support",
       "duration": "3 min",
       "lesson": {
        "what": "The Feedback feature lets users send feedback directly from the workspace, giving the team a channel to report issues and request improvements.",
        "why": "Built-in feedback closes the loop between users and the product team, so real usage shapes the roadmap.",
        "benefits": [
         "Send feedback from inside the workspace",
         "Report issues easily",
         "Request improvements",
         "Shape the product roadmap",
         "Low-friction channel"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Feedback",
          "text": "Go to the Feedback area.",
          "img": "web/cert/p35_1_2048x937.png"
         },
         {
          "n": 2,
          "title": "Write it",
          "text": "Describe the issue or idea.",
          "img": "web/cert/p35_2_2048x934.png"
         },
         {
          "n": 3,
          "title": "Send",
          "text": "Submit it to the team.",
          "img": "web/cert/p35_2_2048x934.png"
         }
        ],
        "useCases": [
         {
          "role": "User",
          "text": "Reports a bug from inside the workspace."
         },
         {
          "role": "Team Admin",
          "text": "Requests a feature for the team."
         },
         {
          "role": "Power user",
          "text": "Suggests an improvement to a workflow."
         }
        ]
       },
       "quiz": [
        {
         "q": "Feedback lets users…",
         "options": [
          "Delete the org",
          "Report issues and request improvements",
          "Change billing",
          "View logs"
         ],
         "answer": 1,
         "explain": "It's a channel to report issues and request improvements."
        },
        {
         "q": "Feedback helps…",
         "options": [
          "Hide problems",
          "Shape the roadmap",
          "Reduce models",
          "Log out"
         ],
         "answer": 1,
         "explain": "It feeds real usage into the roadmap."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g19",
     "title": "19. Help",
     "intro": "Find guidance and support.",
     "modules": [
      {
       "id": "l2m19",
       "title": "Help",
       "tag": "Support",
       "duration": "3 min",
       "lesson": {
        "what": "The Help feature provides access to guidance and support resources so users can find answers and get unblocked quickly.",
        "why": "Accessible help reduces friction and support load — users self-serve answers before reaching out.",
        "benefits": [
         "Access guidance and support",
         "Find answers quickly",
         "Reduce time blocked",
         "Lower support burden",
         "Self-serve first"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Open Help",
          "text": "Go to the Help area.",
          "img": "web/cert/p36_1_2048x921.png"
         },
         {
          "n": 2,
          "title": "Search",
          "text": "Find relevant guidance.",
          "img": "web/cert/p36_2_2048x933.png"
         },
         {
          "n": 3,
          "title": "Resolve",
          "text": "Get unblocked or escalate.",
          "img": "web/cert/p36_2_2048x933.png"
         }
        ],
        "useCases": [
         {
          "role": "New user",
          "text": "Finds onboarding guidance in Help."
         },
         {
          "role": "User",
          "text": "Resolves a question without filing a ticket."
         },
         {
          "role": "Admin",
          "text": "Points the team to Help resources."
         }
        ]
       },
       "quiz": [
        {
         "q": "Help provides…",
         "options": [
          "Billing only",
          "Guidance and support resources",
          "Logs",
          "Connectors"
         ],
         "answer": 1,
         "explain": "It provides guidance and support resources."
        },
        {
         "q": "Help is designed so users can…",
         "options": [
          "Wait longer",
          "Self-serve answers",
          "Delete data",
          "Reduce models"
         ],
         "answer": 1,
         "explain": "It enables self-serve answers first."
        }
       ]
      }
     ]
    },
    {
     "id": "l2g20",
     "title": "20. Log out",
     "intro": "End your session securely.",
     "modules": [
      {
       "id": "l2m20",
       "title": "Log out",
       "tag": "Account",
       "duration": "2 min",
       "lesson": {
        "what": "Log out ends your CommandLyne session securely, signing you out of the workspace.",
        "why": "Clean session termination is basic security hygiene — especially on shared or public machines.",
        "benefits": [
         "End your session securely",
         "Sign out of the workspace",
         "Protect access on shared machines",
         "Simple, reliable sign-out",
         "Good security hygiene"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Find Log out",
          "text": "Open the account menu.",
          "img": "web/cert/p37_1_2048x934.png"
         },
         {
          "n": 2,
          "title": "Confirm",
          "text": "Choose Log out.",
          "img": "web/cert/p37_1_2048x934.png"
         },
         {
          "n": 3,
          "title": "Done",
          "text": "Your session ends securely.",
          "img": "web/cert/p37_1_2048x934.png"
         }
        ],
        "useCases": [
         {
          "role": "User",
          "text": "Logs out on a shared machine."
         },
         {
          "role": "Admin",
          "text": "Ends a session after maintenance."
         },
         {
          "role": "Any role",
          "text": "Signs out securely at day's end."
         }
        ]
       },
       "quiz": [
        {
         "q": "Log out…",
         "options": [
          "Deletes the agent",
          "Ends your session securely",
          "Changes billing",
          "Adds a model"
         ],
         "answer": 1,
         "explain": "It ends your session securely."
        },
        {
         "q": "Logging out matters most on…",
         "options": [
          "Your locked phone",
          "Shared or public machines",
          "Offline devices",
          "New VMs"
         ],
         "answer": 1,
         "explain": "It's key security hygiene on shared machines."
        }
       ]
      }
     ]
    }
   ],
   "exam": {
    "title": "Level 2 Certification Exam — Pro",
    "intro": "Fifteen questions across hierarchy, onboarding and the full feature set. Score 70% to earn your Pro certificate.",
    "questions": [
     {
      "q": "Which role allocates org-wide cost and creates teams?",
      "options": [
       "Team Member",
       "Org Admin",
       "Team Admin",
       "Guest"
      ],
      "answer": 1,
      "explain": "Org Admin manages org-wide cost and team creation."
     },
     {
      "q": "Creating an agent instance triggers…",
      "options": [
       "A support ticket",
       "Provisioning of a dedicated GCP VM",
       "A logout",
       "A new model"
      ],
      "answer": 1,
      "explain": "It provisions a dedicated Compute Engine VM."
     },
     {
      "q": "The Plus (+) menu uploads…",
      "options": [
       "Only text",
       "Image, voice, video and files",
       "Only files",
       "Nothing"
      ],
      "answer": 1,
      "explain": "It supports image, voice, video and file uploads."
     },
     {
      "q": "The Delete Agent kill switch is for…",
      "options": [
       "Everyone",
       "Org and Team Admins",
       "End users",
       "Guests"
      ],
      "answer": 1,
      "explain": "Delete (kill switch) is reserved for admins."
     },
     {
      "q": "The budget indicator shows…",
      "options": [
       "Logs",
       "Remaining budget and reset date",
       "Models",
       "Connectors"
      ],
      "answer": 1,
      "explain": "It shows remaining budget and the reset date."
     },
     {
      "q": "Deep Research is found under…",
      "options": [
       "Settings",
       "Tasks",
       "Channels",
       "Help"
      ],
      "answer": 1,
      "explain": "Deep Research is a Task."
     },
     {
      "q": "Routines are set up by…",
      "options": [
       "Code",
       "A prompt",
       "An admin only",
       "An API key"
      ],
      "answer": 1,
      "explain": "Routines are configured by a prompt."
     },
     {
      "q": "Canvas artifacts are…",
      "options": [
       "Never saved",
       "Versioned automatically",
       "Manual-save",
       "Admin-only"
      ],
      "answer": 1,
      "explain": "Every change is saved and versioned."
     },
     {
      "q": "The Google Workspace connector covers…",
      "options": [
       "Only Gmail",
       "Gmail, Calendar, Drive, Docs, Sheets, Slides, Chat, Meet",
       "Only Drive",
       "No apps"
      ],
      "answer": 1,
      "explain": "It spans the core Workspace apps."
     },
     {
      "q": "Primary and fallback models are set in…",
      "options": [
       "Channels",
       "Model Settings",
       "Logging",
       "Canvas"
      ],
      "answer": 1,
      "explain": "Model Settings holds model preferences."
     },
     {
      "q": "Which is an Integration (not a Connector)?",
      "options": [
       "GitHub",
       "Jira",
       "Google Admin Console",
       "Google Cloud CLI"
      ],
      "answer": 1,
      "explain": "Jira and Bamboo HR are listed under Integrations."
     },
     {
      "q": "MCP stands for…",
      "options": [
       "Multi-Cloud Platform",
       "Model Context Protocol",
       "Managed Compute Plane",
       "My Custom Page"
      ],
      "answer": 1,
      "explain": "MCP is the Model Context Protocol."
     },
     {
      "q": "Team Skills are…",
      "options": [
       "Personal only",
       "Shared across the team",
       "Logs",
       "Budgets"
      ],
      "answer": 1,
      "explain": "They are shared across the team."
     },
     {
      "q": "The Policies feature is currently…",
      "options": [
       "In production",
       "Only in staging",
       "Removed",
       "Free only"
      ],
      "answer": 1,
      "explain": "Policies is in staging, not yet production."
     },
     {
      "q": "Browser automation is valuable when…",
      "options": [
       "An API exists",
       "No API is available",
       "Logging out",
       "Reducing models"
      ],
      "answer": 1,
      "explain": "It shines for web tasks with no API."
     }
    ]
   }
  },
  {
   "id": "l3",
   "name": "Level 3 — Expert",
   "theme": "Security & Mastery",
   "subtitle": "Security, advanced security and real-world use cases to get full value from CommandLyne.",
   "blurb": "The expert level covers CommandLyne's full security model, advanced defence-in-depth practices, and a package of real-world use cases by company, department and role.",
   "groups": [
    {
     "id": "l3g1",
     "title": "1. Security",
     "intro": "Enterprise-grade security and governance across CommandLyne.",
     "modules": [
      {
       "id": "l3m1a",
       "title": "Identity Gate & Secret Management",
       "tag": "Security",
       "duration": "6 min",
       "lesson": {
        "what": "CommandLyne enforces identity at the door: Google Workspace SSO, Role-Based Access Control, user-to-agent mapping, no anonymous access and admin-controlled membership. Secrets are equally protected: no plaintext API keys, credentials held in secure secret management, token rotation, no local credential exposure, and keys/tokens protected at runtime.",
        "why": "Strong identity plus secret hygiene removes the two biggest enterprise AI risks: unauthorised access and leaked credentials. Every action is tied to a real, mapped identity, and no secret ever sits in plaintext.",
        "benefits": [
         "Google Workspace SSO and RBAC",
         "User-to-agent mapping, no anonymous access",
         "Admin-controlled workspace membership",
         "No plaintext API keys; secure secret management",
         "Token rotation; keys protected at runtime"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Identity Gate",
          "text": "SSO + RBAC map every user to an agent.",
          "img": "web/cert/p09_1_2048x683.png"
         },
         {
          "n": 2,
          "title": "No anonymous access",
          "text": "Membership is admin-controlled.",
          "img": "web/cert/p13_1_1378x942.png"
         },
         {
          "n": 3,
          "title": "Secret management",
          "text": "Credentials are encrypted, rotated, never plaintext.",
          "img": "web/cert/p06_1_2048x916.png"
         }
        ],
        "useCases": [
         {
          "role": "CISO",
          "text": "Proves every AI action ties to an SSO identity and RBAC role."
         },
         {
          "role": "Security engineer",
          "text": "Relies on rotation and no-plaintext storage for key safety."
         },
         {
          "role": "IT admin",
          "text": "Controls workspace membership centrally."
         }
        ]
       },
       "quiz": [
        {
         "q": "How do users authenticate?",
         "options": [
          "Anonymous",
          "Google Workspace SSO with RBAC",
          "Shared password",
          "No auth"
         ],
         "answer": 1,
         "explain": "Identity Gate uses Workspace SSO and RBAC."
        },
        {
         "q": "How are API keys handled?",
         "options": [
          "Plaintext on disk",
          "Secure secret management, no plaintext",
          "In the URL",
          "Emailed"
         ],
         "answer": 1,
         "explain": "No plaintext keys; secrets are managed securely with rotation."
        }
       ]
      },
      {
       "id": "l3m1b",
       "title": "Isolation, Kill Switch & Audit Logging",
       "tag": "Security",
       "duration": "6 min",
       "lesson": {
        "what": "Isolation gives dedicated runtimes, no shared execution across isolated users/agents, memory separation by governance scope and strong tenant/workflow separation. The Kill Switch lets admins terminate sessions, stop runaway automation, enforce token caps, stop/restart instances and disable high-risk tools. Audit Logging captures prompt execution, tool usage, external API calls and instance provisioning, with admin export.",
        "why": "Isolation contains risk, the kill switch stops it in real time, and audit logging proves what happened — together they make AI activity controllable and accountable.",
        "benefits": [
         "Dedicated runtimes; no shared execution",
         "Memory separation by governance scope",
         "Kill switch: terminate sessions, cap tokens, disable tools",
         "Audit logs: prompts, tools, API calls, provisioning",
         "Admin export for compliance"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Isolation",
          "text": "Each agent runs in a separated runtime.",
          "img": "web/cert/p06_1_2048x916.png"
         },
         {
          "n": 2,
          "title": "Kill switch",
          "text": "Admins can instantly stop or cap an agent.",
          "img": "web/cert/p14_1_2048x933.png"
         },
         {
          "n": 3,
          "title": "Audit logging",
          "text": "Key actions are logged and exportable.",
          "img": "web/cert/p24_1_2048x845.png"
         }
        ],
        "useCases": [
         {
          "role": "Admin",
          "text": "Hits the kill switch to stop a runaway automation."
         },
         {
          "role": "Compliance",
          "text": "Exports audit logs for a review."
         },
         {
          "role": "Security architect",
          "text": "Relies on isolation to limit blast radius."
         }
        ]
       },
       "quiz": [
        {
         "q": "The kill switch lets admins…",
         "options": [
          "Add models",
          "Terminate sessions and cap tokens",
          "Send email",
          "Change billing"
         ],
         "answer": 1,
         "explain": "It terminates sessions, caps tokens and disables high-risk tools."
        },
        {
         "q": "Audit logging captures…",
         "options": [
          "Only billing",
          "Prompts, tool usage, API calls, provisioning",
          "Nothing",
          "Only logins"
         ],
         "answer": 1,
         "explain": "It logs prompt execution, tool usage, API calls and provisioning."
        }
       ]
      },
      {
       "id": "l3m1c",
       "title": "Encryption, Boundaries & Observability",
       "tag": "Security",
       "duration": "6 min",
       "lesson": {
        "what": "CommandLyne protects data at rest and in transit — API keys, tokens, log archives, backups, configuration and workflow data — with secrets in secure management and no plaintext on disk; inter-service traffic follows secure internal networking. Runtime isolation assures no shared memory, no cross-instance visibility, reduced lateral movement and permission-scoped execution. Agent Boundary Controls prevent privilege escalation, cross-instance access, secret retrieval, policy override and restricted commands. All important actions are observable and exportable.",
        "why": "Defence in depth: encryption protects data, runtime isolation contains agents, boundary controls cap what agents can ever do, and observability proves it — agents cannot escalate beyond their IAM roles.",
        "benefits": [
         "Encryption at rest and in transit",
         "Secrets managed; no plaintext on disk",
         "Runtime isolation: no cross-instance visibility",
         "Agents cannot escalate privileges or retrieve secrets",
         "All key actions logged and exportable"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Encryption",
          "text": "Sensitive data protected at rest and in transit.",
          "img": "web/cert/p06_1_2048x916.png"
         },
         {
          "n": 2,
          "title": "Boundary controls",
          "text": "Agents can't escalate, override policy or grab secrets.",
          "img": "web/cert/p13_1_1378x942.png"
         },
         {
          "n": 3,
          "title": "Observability",
          "text": "Actions are logged for compliance and review.",
          "img": "web/cert/p24_1_2048x845.png"
         }
        ],
        "useCases": [
         {
          "role": "CISO",
          "text": "Confirms agents can't exceed assigned IAM roles."
         },
         {
          "role": "Auditor",
          "text": "Exports logs to investigate an incident."
         },
         {
          "role": "Architect",
          "text": "Designs scoped integration access per agent."
         }
        ]
       },
       "quiz": [
        {
         "q": "Agents cannot…",
         "options": [
          "Run workflows",
          "Escalate privileges beyond IAM roles",
          "Use connectors",
          "Chat"
         ],
         "answer": 1,
         "explain": "Boundary controls prevent privilege escalation and policy override."
        },
        {
         "q": "Sensitive data is protected…",
         "options": [
          "Only at rest",
          "At rest and in transit",
          "Never",
          "Only in logs"
         ],
         "answer": 1,
         "explain": "Encryption covers data at rest and in transit."
        }
       ]
      }
     ]
    },
    {
     "id": "l3g2",
     "title": "2. Advanced Security",
     "intro": "Beyond the baseline: defence-in-depth practices for high-assurance deployments.",
     "modules": [
      {
       "id": "l3m2a",
       "title": "Defence-in-depth & threat model",
       "tag": "Adv. Security",
       "duration": "7 min",
       "lesson": {
        "what": "Advanced Security treats CommandLyne as a layered system where each control assumes the one before it may fail. The threat model focuses on AI-specific risks — prompt injection, tool misuse, data exfiltration through model calls, and credential abuse — layered on top of standard cloud threats. Controls are arranged so identity, isolation, secrets, boundaries and audit reinforce each other rather than acting alone.",
        "why": "A single control is a single point of failure. Mapping AI-specific threats to overlapping controls means a bypass at one layer is caught at the next — essential for regulated and high-value deployments.",
        "benefits": [
         "Layered controls that assume upstream failure",
         "Explicit AI threat model: injection, exfiltration, tool misuse",
         "Identity + isolation + secrets + boundaries + audit combined",
         "No single point of failure",
         "Tuned for regulated, high-assurance use"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Map the threats",
          "text": "Identify AI-specific and cloud risks.",
          "img": "web/cert/p13_1_1378x942.png"
         },
         {
          "n": 2,
          "title": "Layer controls",
          "text": "Each layer backstops the previous one.",
          "img": "web/cert/p06_1_2048x916.png"
         },
         {
          "n": 3,
          "title": "Assume breach",
          "text": "Design so one bypass is caught downstream.",
          "img": "web/cert/p24_1_2048x845.png"
         }
        ],
        "useCases": [
         {
          "role": "Security architect",
          "text": "Builds a layered control map for a regulated workload."
         },
         {
          "role": "CISO",
          "text": "Briefs the board on the AI-specific threat model."
         },
         {
          "role": "Risk officer",
          "text": "Validates no single control is load-bearing alone."
         }
        ]
       },
       "quiz": [
        {
         "q": "The core idea of defence-in-depth is…",
         "options": [
          "One strong control",
          "Layered controls that backstop each other",
          "No controls",
          "Trusting the model"
         ],
         "answer": 1,
         "explain": "Layers assume upstream controls may fail and backstop them."
        },
        {
         "q": "Which is an AI-specific threat in the model?",
         "options": [
          "Power outage",
          "Prompt injection / data exfiltration via model calls",
          "Disk failure",
          "Typos"
         ],
         "answer": 1,
         "explain": "Prompt injection and exfiltration are AI-specific threats."
        }
       ]
      },
      {
       "id": "l3m2b",
       "title": "Hardening, least privilege & key governance",
       "tag": "Adv. Security",
       "duration": "7 min",
       "lesson": {
        "what": "Hardening narrows what each agent can ever do: least-privilege IAM, scoped connector and integration permissions, tight token caps and short rotation cycles, and disabling high-risk tools by default. BYOK key governance keeps model keys owned by the customer, rotated regularly, and never written to disk — with the kill switch as the emergency control to revoke access instantly.",
        "why": "Most damage comes from over-broad permissions and stale keys. Granting the minimum, rotating aggressively and being able to revoke in one click shrinks the blast radius of any compromise.",
        "benefits": [
         "Least-privilege IAM for every agent",
         "Scoped connector/integration permissions",
         "Tight token caps and short key rotation",
         "High-risk tools disabled by default",
         "Customer-owned BYOK keys, instantly revocable"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Least privilege",
          "text": "Grant each agent only what it needs.",
          "img": "web/cert/p13_1_1378x942.png"
         },
         {
          "n": 2,
          "title": "Govern keys",
          "text": "Rotate BYOK keys; never store plaintext.",
          "img": "web/cert/p06_1_2048x916.png"
         },
         {
          "n": 3,
          "title": "Emergency revoke",
          "text": "Use the kill switch to cut access instantly.",
          "img": "web/cert/p14_1_2048x933.png"
         }
        ],
        "useCases": [
         {
          "role": "Platform owner",
          "text": "Sets least-privilege IAM per agent and team."
         },
         {
          "role": "Security engineer",
          "text": "Enforces short token caps and rotation."
         },
         {
          "role": "Admin",
          "text": "Disables high-risk tools until explicitly needed."
         }
        ]
       },
       "quiz": [
        {
         "q": "Least privilege means…",
         "options": [
          "Maximum access",
          "Grant only what the agent needs",
          "No access at all",
          "Shared admin keys"
         ],
         "answer": 1,
         "explain": "Each agent gets the minimum permissions required."
        },
        {
         "q": "In an emergency, access is cut via…",
         "options": [
          "A new VM",
          "The kill switch",
          "An email",
          "A model swap"
         ],
         "answer": 1,
         "explain": "The kill switch revokes access instantly."
        }
       ]
      },
      {
       "id": "l3m2c",
       "title": "Compliance posture & continuous monitoring",
       "tag": "Adv. Security",
       "duration": "6 min",
       "lesson": {
        "what": "CommandLyne's compliance posture (SOC 2 Type 2, ISO 27001:2022, HIPAA-aligned) is sustained through continuous monitoring: exportable audit logs feed review and investigation, anomalies in usage or tool calls are surfaced, and admins run periodic access reviews. Security is treated as an ongoing operating process, not a one-time setup.",
        "why": "Certifications prove a point in time; continuous monitoring proves you stay compliant. Exportable logs plus regular access reviews turn the security model into something you can audit and defend over time.",
        "benefits": [
         "SOC 2 Type 2, ISO 27001:2022, HIPAA-aligned posture",
         "Exportable audit logs for review and investigation",
         "Surface anomalies in usage and tool calls",
         "Periodic access and permission reviews",
         "Security as a continuous operating process"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Baseline",
          "text": "Anchor on SOC 2 / ISO / HIPAA controls.",
          "img": "web/cert/p03_1_1454x976.png"
         },
         {
          "n": 2,
          "title": "Monitor",
          "text": "Export logs; watch for anomalies.",
          "img": "web/cert/p24_1_2048x845.png"
         },
         {
          "n": 3,
          "title": "Review",
          "text": "Run periodic access reviews.",
          "img": "web/cert/p13_1_1378x942.png"
         }
        ],
        "useCases": [
         {
          "role": "Compliance lead",
          "text": "Exports logs to evidence SOC 2 controls."
         },
         {
          "role": "CISO",
          "text": "Schedules quarterly access reviews."
         },
         {
          "role": "Auditor",
          "text": "Traces anomalies through exported logs."
         }
        ]
       },
       "quiz": [
        {
         "q": "Compliance is sustained through…",
         "options": [
          "One-time setup",
          "Continuous monitoring and reviews",
          "Ignoring logs",
          "Public access"
         ],
         "answer": 1,
         "explain": "Continuous monitoring and periodic reviews sustain compliance."
        },
        {
         "q": "Which posture is highlighted?",
         "options": [
          "PCI only",
          "SOC 2 Type 2, ISO 27001:2022, HIPAA",
          "GDPR only",
          "None"
         ],
         "answer": 1,
         "explain": "SOC 2 Type 2, ISO 27001:2022 and HIPAA alignment."
        }
       ]
      }
     ]
    },
    {
     "id": "l3g3",
     "title": "3. Real-World Use Cases",
     "intro": "A package of end-to-end scenarios by company, department and role to get full value.",
     "modules": [
      {
       "id": "l3m3a",
       "title": "Sales & Revenue teams",
       "tag": "Use Cases",
       "duration": "6 min",
       "lesson": {
        "what": "For a B2B sales organisation, CommandLyne acts as a revenue co-pilot. After a call, the agent updates the CRM, creates follow-up tasks in Jira, drafts the follow-up email in Gmail and logs next steps — automatically. Smart routing keeps routine drafting on cost-efficient models and escalates complex proposals to premium ones.",
        "why": "Sales reps lose hours to admin. Automating post-call work and CRM hygiene lets reps sell more while leaders get clean pipeline data — the productivity and cost story made concrete.",
        "benefits": [
         "Auto CRM updates and next-step logging",
         "Follow-up emails drafted in Gmail",
         "Jira tasks created from call outcomes",
         "Smart routing controls drafting cost",
         "Cleaner pipeline data for leaders"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Capture the call",
          "text": "Agent summarises outcomes and actions.",
          "img": "web/cert/p04_1_1182x622.png"
         },
         {
          "n": 2,
          "title": "Update systems",
          "text": "CRM, Jira and Gmail updated automatically.",
          "img": "web/cert/p18_2_2048x406.png"
         },
         {
          "n": 3,
          "title": "Follow up",
          "text": "Drafted email and tasks ready to send.",
          "img": "web/cert/p15_1_2048x931.png"
         }
        ],
        "useCases": [
         {
          "role": "Sales rep",
          "text": "Finishes a call and the CRM, ticket and email are already drafted."
         },
         {
          "role": "Sales manager",
          "text": "Gets reliable pipeline data without chasing reps."
         },
         {
          "role": "RevOps",
          "text": "Standardises post-call workflows across the team."
         }
        ]
       },
       "quiz": [
        {
         "q": "After a call, the agent can…",
         "options": [
          "Only chat",
          "Update CRM, create tasks and draft follow-ups",
          "Delete the deal",
          "Log out"
         ],
         "answer": 1,
         "explain": "It automates CRM, tasks and follow-up drafting."
        },
        {
         "q": "Smart routing in sales helps by…",
         "options": [
          "Raising cost",
          "Keeping routine drafting on efficient models",
          "Disabling email",
          "Removing CRM"
         ],
         "answer": 1,
         "explain": "It routes routine work to cost-efficient models."
        }
       ]
      },
      {
       "id": "l3m3b",
       "title": "Finance, HR & Operations",
       "tag": "Use Cases",
       "duration": "6 min",
       "lesson": {
        "what": "For back-office functions, CommandLyne becomes a governed analyst. Finance runs reporting and variance analysis in minutes via Sheets and Deep Research; HR connects BambooHR to answer routine people queries and draft policy responses; Operations builds routines that compile daily status from Jira and Workspace. Each team works inside its own budget and isolated agent.",
        "why": "Back-office work is repetitive and data-heavy — exactly what governed automation accelerates, while isolation and budgets keep sensitive Finance/HR data controlled.",
        "benefits": [
         "Finance: fast reporting and variance analysis",
         "HR: BambooHR queries and policy drafting",
         "Ops: scheduled status compilation routines",
         "Per-team budgets and isolated agents",
         "Sensitive data kept in scope"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Connect systems",
          "text": "Sheets, BambooHR, Jira and Workspace.",
          "img": "web/cert/p17_1_2048x927.png"
         },
         {
          "n": 2,
          "title": "Automate",
          "text": "Routines and Deep Research do the heavy lifting.",
          "img": "web/cert/p15_1_2048x931.png"
         },
         {
          "n": 3,
          "title": "Govern",
          "text": "Budgets and isolation keep data controlled.",
          "img": "web/cert/p11_1_2048x1130.png"
         }
        ],
        "useCases": [
         {
          "role": "Finance analyst",
          "text": "Produces a variance report in minutes, not hours."
         },
         {
          "role": "HR manager",
          "text": "Answers routine leave/policy queries via a governed agent."
         },
         {
          "role": "Ops lead",
          "text": "Gets an auto-compiled daily status every morning."
         }
        ]
       },
       "quiz": [
        {
         "q": "HR's use case relies on which integration?",
         "options": [
          "GitHub",
          "Bamboo HR",
          "Cloud CLI",
          "Discord"
         ],
         "answer": 1,
         "explain": "HR connects BambooHR for people queries and policy drafting."
        },
        {
         "q": "Sensitive Finance/HR data stays controlled via…",
         "options": [
          "Shared agents",
          "Per-team budgets and isolated agents",
          "Public access",
          "No governance"
         ],
         "answer": 1,
         "explain": "Isolation and per-team budgets keep data in scope."
        }
       ]
      },
      {
       "id": "l3m3c",
       "title": "Engineering, Support & rollout strategy",
       "tag": "Use Cases",
       "duration": "7 min",
       "lesson": {
        "what": "For technical and customer-facing teams, Engineering uses the GitHub connector and custom Skills for PR summaries, issue triage and code review; Support runs a real-time contact-centre assistant with after-call automation and Channels (Slack/Discord) for fast answers. The recommended rollout is to start with a 10–20 user Pilot (Codimite GCP, BYOK), prove value on one team, then scale to Codimite Hosted or Customer Hosted (BYOC) — sharing Team Skills so each new team inherits proven workflows.",
        "why": "Adoption succeeds when it starts small, proves value, and spreads with reusable skills. This package ties the features back to a concrete, low-risk path to enterprise-wide value.",
        "benefits": [
         "Engineering: GitHub + custom Skills for code/issues",
         "Support: real-time assistant + after-call automation",
         "Channels (Slack/Discord) for fast answers",
         "Pilot → prove value → scale to Hosted or BYOC",
         "Team Skills spread proven workflows"
        ],
        "steps": [
         {
          "n": 1,
          "title": "Pilot",
          "text": "Start with 10–20 users on one team.",
          "img": "web/cert/p11_1_2048x1130.png"
         },
         {
          "n": 2,
          "title": "Prove value",
          "text": "Use connectors, skills and channels in real work.",
          "img": "web/cert/p21_1_2048x919.png"
         },
         {
          "n": 3,
          "title": "Scale",
          "text": "Roll out org-wide, sharing Team Skills.",
          "img": "web/cert/p33_1_2048x935.png"
         }
        ],
        "useCases": [
         {
          "role": "Developer",
          "text": "Gets PR summaries and issue triage via GitHub + Skills."
         },
         {
          "role": "Support agent",
          "text": "Uses a real-time assistant with after-call automation."
         },
         {
          "role": "Transformation lead",
          "text": "Runs a pilot, proves ROI, then scales with Team Skills."
         }
        ]
       },
       "quiz": [
        {
         "q": "The recommended rollout starts with…",
         "options": [
          "Org-wide launch",
          "A 10–20 user pilot",
          "No users",
          "Customer Hosted first"
         ],
         "answer": 1,
         "explain": "Start with a 10–20 user pilot, then scale."
        },
        {
         "q": "Proven workflows spread across teams via…",
         "options": [
          "Email",
          "Team Skills",
          "Logs",
          "Budgets"
         ],
         "answer": 1,
         "explain": "Team Skills let new teams inherit proven workflows."
        }
       ]
      }
     ]
    }
   ],
   "exam": {
    "title": "Level 3 Certification Exam — Expert",
    "intro": "Twelve questions on security, advanced security and real-world application. Score 70% to earn your Expert certificate.",
    "questions": [
     {
      "q": "How do users authenticate to CommandLyne?",
      "options": [
       "Anonymous",
       "Google Workspace SSO with RBAC",
       "Shared password",
       "No auth"
      ],
      "answer": 1,
      "explain": "Identity Gate uses Workspace SSO and RBAC."
     },
     {
      "q": "How are API keys stored?",
      "options": [
       "Plaintext",
       "Secure secret management, no plaintext",
       "In URLs",
       "In email"
      ],
      "answer": 1,
      "explain": "Secrets are managed securely; no plaintext on disk."
     },
     {
      "q": "The kill switch lets admins…",
      "options": [
       "Add models",
       "Terminate sessions, cap tokens, disable tools",
       "Change billing",
       "Send email"
      ],
      "answer": 1,
      "explain": "It terminates sessions, caps tokens and disables high-risk tools."
     },
     {
      "q": "Audit logging captures…",
      "options": [
       "Only logins",
       "Prompts, tool usage, API calls, provisioning",
       "Nothing",
       "Only billing"
      ],
      "answer": 1,
      "explain": "It logs prompt execution, tool usage, API calls and provisioning."
     },
     {
      "q": "Agents cannot…",
      "options": [
       "Run workflows",
       "Escalate privileges beyond IAM roles",
       "Chat",
       "Use connectors"
      ],
      "answer": 1,
      "explain": "Boundary controls prevent privilege escalation."
     },
     {
      "q": "Sensitive data is encrypted…",
      "options": [
       "Only at rest",
       "At rest and in transit",
       "Never",
       "Only in logs"
      ],
      "answer": 1,
      "explain": "Encryption covers data at rest and in transit."
     },
     {
      "q": "Defence-in-depth means…",
      "options": [
       "One strong control",
       "Layered controls that backstop each other",
       "No controls",
       "Trusting the model"
      ],
      "answer": 1,
      "explain": "Layers assume upstream failure and backstop each other."
     },
     {
      "q": "Least privilege means…",
      "options": [
       "Maximum access",
       "Grant only what the agent needs",
       "No access",
       "Shared keys"
      ],
      "answer": 1,
      "explain": "Each agent gets the minimum permissions."
     },
     {
      "q": "Compliance is sustained by…",
      "options": [
       "One-time setup",
       "Continuous monitoring and reviews",
       "Ignoring logs",
       "Public access"
      ],
      "answer": 1,
      "explain": "Continuous monitoring and periodic reviews sustain it."
     },
     {
      "q": "In the sales use case, after a call the agent…",
      "options": [
       "Logs out",
       "Updates CRM, creates tasks, drafts follow-up",
       "Deletes the deal",
       "Does nothing"
      ],
      "answer": 1,
      "explain": "It automates CRM, tasks and follow-up drafting."
     },
     {
      "q": "The recommended rollout starts with…",
      "options": [
       "Org-wide launch",
       "A 10–20 user pilot",
       "Customer Hosted",
       "No users"
      ],
      "answer": 1,
      "explain": "Start with a 10–20 user pilot, then scale."
     },
     {
      "q": "Proven workflows spread across teams via…",
      "options": [
       "Email",
       "Team Skills",
       "Logs",
       "Budgets"
      ],
      "answer": 1,
      "explain": "Team Skills let teams inherit proven workflows."
     }
    ]
   }
  }
 ]
};
