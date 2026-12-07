/* =========================================================
   AI CENTRAL - AI TOOLS DATA REPOSITORY
   ========================================================= */

const AI_TOOLS = [
    {
        id: "deepseek",
        logo: "DS",
        logoUrl: "",
        name: "DeepSeek",
        category: "Coding",
        bestFor: "Best for Coding & Reasoning",
        pricingType: "Free / API",
        pricingDetails: "Free chat app/web access; pay-as-you-go API starting at $0.15 / $0.60 per 1M input/output tokens off-peak for V4.1 Flash ($0.30 / $1.20 peak) and $0.66 / $1.98 off-peak for V4 Pro ($1.32 / $3.96 peak).",
        shortDesc: "High-efficiency AI model family strong in coding, math, and deep reasoning with a free app and low-cost API.",
        overview: "DeepSeek offers frontier-competitive reasoning and software development capabilities with a free assistant app and highly economical token pricing for developers building AI tools.",
        bestUses: [
            "Algorithmic problem solving, debugging, and code generation",
            "Technical reasoning, math logic, and large-context analysis",
            "Budget-friendly API integration for apps and prototypes"
        ],
        features: [
            "Thinking and non-thinking reasoning modes",
            "Large context window support (up to 1M tokens on V4 models)",
            "Low-cost API with prompt caching and JSON/tool call support"
        ],
        strengths: [
            "Free assistant app and very low API token costs",
            "Strong performance on coding and technical reasoning tasks"
        ],
        weaknesses: [
            "Peak/off-peak API pricing windows can affect costs",
            "Availability or latency may vary by region"
        ],
        lastUpdated: "December 2026",
        officialUrl: "https://www.deepseek.com"
    },
    {
        id: "claude",
        logo: "CL",
        logoUrl: "",
        name: "Claude",
        category: "Coding",
        bestFor: "Best for Writing & Coding",
        pricingType: "Free / Premuim",
        pricingDetails: "Free plan available with usage limits; Pro at $20/month ($17/month billed annually); Max at $100/month; Ultra at $200/month; Team seats from $20/month billed annually.",
        shortDesc: "Anthropic's AI assistant known for nuanced writing, long-document analysis, Artifacts, and Claude Code.",
        overview: "Claude by Anthropic is built with Constitutional AI and excels at careful writing, summarizing dense documents, interactive Artifacts, and agentic software development via Claude Code.",
        bestUses: [
            "Drafting and editing clear, nuanced reports, articles, and documentation",
            "Analyzing long PDFs, codebases, and multi-file projects",
            "Building interactive previews with Artifacts and coding workflows"
        ],
        features: [
            "Artifacts workspace for live code, UI, and document previews",
            "Claude Code and Projects for organized multi-file context",
            "Up to 1M token context window on supported models"
        ],
        strengths: [
            "Natural, well-structured writing and strong coding assistance",
            "Helpful visual workspace with Artifacts and Projects"
        ],
        weaknesses: [
            "Rolling 5-hour and weekly usage limits apply on plans",
            "Heavy coding or higher tiers get expensive for daily all-day use"
        ],
        lastUpdated: "December 2026",
        officialUrl: "https://claude.ai"
    },
    {
        id: "gemini",
        logo: "GM",
        logoUrl: "",
        name: "Google Gemini",
        category: "Coding",
        bestFor: "Best for Research & Ecosystem",
        pricingType: "Free / Premuim",
        pricingDetails: "Free plan with a Google account; Google AI Plus at ₱285/month, Google AI Pro at ₱1,100/month, and Google AI Ultra starting at ₱5,999/month.",
        shortDesc: "Google's multimodal AI assistant with Deep Research, Gemini Live, Canvas, and deep Google Workspace integration.",
        overview: "Google Gemini combines multimodal understanding, live search grounding, long-context document processing, and built-in tools across Google apps like Gmail, Drive, Docs, and Colab.",
        bestUses: [
            "Multi-step research with Deep Research and real-time search grounding",
            "Working across large files, PDFs, code, and Google Workspace apps",
            "Brainstorming, prototyping, and everyday study or productivity tasks"
        ],
        features: [
            "Deep Research, Gemini Live, and Canvas for collaborative work",
            "Up to 1M token context window on supported Gemini 4 models",
            "Bundled Google One cloud storage on paid consumer plans"
        ],
        strengths: [
            "Strong integration with Google Search, Drive, Docs, and Gmail",
            "Accessible free tier plus storage perks on paid plans"
        ],
        weaknesses: [
            "Compute-based usage limits reset periodically on heavier tasks",
            "Top models and higher limits require AI Pro or Ultra tiers"
        ],
        lastUpdated: "December 2026",
        officialUrl: "https://gemini.google.com"
    },
    {
        id: "github-copilot",
        logo: "GC",
        logoUrl: "",
        name: "GitHub Copilot",
        category: "Coding",
        bestFor: "Best for Coding",
        pricingType: "Free / Premuim",
        pricingDetails: "Free tier available ($0/month with 2,000 completions); Pro at $10/month; Pro+ at $39/month; Max at $100/month; Free for verified students and teachers.",
        shortDesc: "AI pair programmer that suggests real-time code completions, functions, and debugging fixes directly inside your IDE.",
        overview: "GitHub Copilot is an AI-powered coding assistant developed by GitHub and OpenAI. It integrates directly into editors like VS Code, JetBrains, and Neovim to autocomplete code and explain complex logic.",
        bestUses: [
            "Real-time code autocompletion and boilerplate generation",
            "Debugging syntax errors and explaining unfamiliar codebases",
            "Writing unit tests and documentation comments"
        ],
        features: [
            "Multi-line code suggestions in dozens of programming languages",
            "In-editor Copilot Chat for interactive troubleshooting",
            "Pull request summaries and terminal command assistance"
        ],
        strengths: [
            "Seamless integration into popular IDEs",
            "Free access for verified students via GitHub Education",
            "Speeds up repetitive software development tasks"
        ],
        weaknesses: [
            "Can occasionally generate outdated or insecure code patterns",
            "Requires a paid subscription for regular professional use"
        ],
        lastUpdated: "December 2026",
        officialUrl: "https://github.com/features/copilot"
    },
    {
        id: "chatgpt",
        logo: "GPT",
        logoUrl: "",
        name: "ChatGPT",
        category: "Coding",
        bestFor: "Best for Research & Writing",
        pricingType: "Free / Premuim",
        pricingDetails: "Free plan available; ChatGPT Plus at $20/month; Team & Enterprise tiers available.",
        shortDesc: "Versatile conversational AI assistant capable of writing, research synthesis, coding help, and data analysis.",
        overview: "ChatGPT by OpenAI is a multi-purpose generative AI platform designed for natural language conversation, problem-solving, code generation, and academic or professional research.",
        bestUses: [
            "Brainstorming project ideas and drafting structured outlines",
            "Explaining academic concepts and summarizing long articles",
            "Generating and debugging HTML, CSS, JavaScript, and Python scripts"
        ],
        features: [
            "Web browsing for up-to-date information",
            "File uploads for PDF and spreadsheet analysis",
            "Custom GPTs tailored to specific workflows"
        ],
        strengths: [
            "Highly intuitive and beginner-friendly interface",
            "Strong reasoning across technical and creative subjects",
            "Generous free tier for everyday tasks"
        ],
        weaknesses: [
            "Usage caps apply on advanced models for free users",
            "May hallucinate citations if not verified"
        ],
        lastUpdated: "November 2026",
        officialUrl: "https://chatgpt.com"
    },
    {
        id: "midjourney",
        logo: "MJ",
        logoUrl: "",
        name: "Midjourney",
        category: "Image Generation",
        bestFor: "Best for Image Generation",
        pricingType: "Paid",
        pricingDetails: "Basic Plan starts at $10/month; Standard Plan at $30/month; Pro Plan at $60/month.",
        shortDesc: "Industry-leading AI art and image generator known for photorealistic textures, lighting, and artistic illustrations.",
        overview: "Midjourney is an independent AI research lab and generative image tool that turns text prompts into high-resolution artwork, concept designs, logos, and photorealistic visuals.",
        bestUses: [
            "Creating high-detail concept art and digital illustrations",
            "Designing promotional posters, mockups, and brand moodboards",
            "Generating photorealistic imagery for creative campaigns"
        ],
        features: [
            "High-resolution upscaling and aspect ratio controls",
            "Style reference and character consistency parameters",
            "Web-based image editor with inpainting and pan/zoom"
        ],
        strengths: [
            "Exceptional artistic quality, lighting, and composition",
            "Active community gallery for prompt inspiration"
        ],
        weaknesses: [
            "No permanent free tier available",
            "Requires prompt-crafting practice for exact layouts"
        ],
        lastUpdated: "November 2026",
        officialUrl: "https://www.midjourney.com"
    },
    {
        id: "jasper-ai",
        logo: "JA",
        logoUrl: "",
        name: "Jasper AI",
        category: "Marketing",
        bestFor: "Best for Digital Marketing",
        pricingType: "Free Trial / Premuim",
        pricingDetails: "7-day free trial; Creator plan starts at $39/month (billed annually); Pro plan at $59/month.",
        shortDesc: "AI marketing co-pilot built for brand-consistent ad copy, campaign planning, and enterprise content creation.",
        overview: "Jasper AI is a specialized artificial intelligence platform tailored for marketing teams, copywriters, and business owners to scale on-brand campaigns across channels.",
        bestUses: [
            "Writing high-converting Facebook, Google, and Instagram ad copy",
            "Maintaining consistent brand voice across marketing teams",
            "Generating full multi-channel marketing campaign briefs"
        ],
        features: [
            "Brand Voice memory trained on company style guides",
            "50+ dedicated marketing and copywriting templates",
            "Built-in campaign workflow planner"
        ],
        strengths: [
            "Purpose-built for business promotion and conversion copy",
            "Strong collaboration tools for marketing agencies"
        ],
        weaknesses: [
            "Higher price point compared to general AI writers",
            "Overkill for casual or student-only usage"
        ],
        lastUpdated: "November 2026",
        officialUrl: "https://www.jasper.ai"
    },
    {
        id: "runway-ml",
        logo: "RW",
        logoUrl: "",
        name: "Runway",
        category: "Video",
        bestFor: "Best for Video Editing",
        pricingType: "Free / Premuim",
        pricingDetails: "Free Basic plan (125 one-time credits); Standard at $12/month; Pro at $28/month.",
        shortDesc: "Next-generation AI video creation and editing suite offering text-to-video, background removal, and motion brush.",
        overview: "Runway is a creative AI video suite used by filmmakers, content creators, and editors to generate video clips from text or images and automate complex visual effects.",
        bestUses: [
            "Generating short B-roll video clips from text or still images",
            "Removing video backgrounds without a green screen",
            "Applying motion tracking and cinematic color grading"
        ],
        features: [
            "Gen-3 Alpha text-to-video and image-to-video synthesis",
            "AI Magic Tools (Inpainting, Super-Slow Motion, Lip Sync)",
            "Browser-based multi-track video timeline editor"
        ],
        strengths: [
            "Runs completely in a web browser without heavy GPU hardware",
            "Industry-leading video generation realism"
        ],
        weaknesses: [
            "Free credits run out quickly during high-resolution renders",
            "Video generation times can vary during peak hours"
        ],
        lastUpdated: "November 2026",
        officialUrl: "https://runwayml.com"
    },
    {
        id: "surfer-seo",
        logo: "SF",
        logoUrl: "",
        name: "Surfer SEO",
        category: "SEO",
        bestFor: "Best for SEO Optimization",
        pricingType: "Paid",
        pricingDetails: "Essential plan starts at $79/month; Scale plan at $175/month.",
        shortDesc: "Data-driven SEO optimization platform that analyzes top-ranking pages to guide keyword usage and content structure.",
        overview: "Surfer SEO helps website owners, bloggers, and digital marketers optimize articles for Google search rankings using real-time SERP analysis and keyword density scoring.",
        bestUses: [
            "Optimizing blog posts and landing pages for target keywords",
            "Auditing existing web pages to improve search engine visibility",
            "Building topical authority maps and keyword clusters"
        ],
        features: [
            "Real-time Content Score analyzer while writing",
            "SERP Analyzer comparing competitor word counts and headings",
            "Automated internal linking suggestions"
        ],
        strengths: [
            "Actionable, easy-to-follow on-page SEO checklist",
            "Integrates smoothly with Google Docs and WordPress"
        ],
        weaknesses: [
            "No free tier available for beginners",
            "AI article generation credits cost extra"
        ],
        lastUpdated: "November 2026",
        officialUrl: "https://surferseo.com"
    },
    {
        id: "buffer-ai",
        logo: "BF",
        logoUrl: "",
        name: "Buffer AI Assistant",
        category: "Social Media",
        bestFor: "Best for Social Media",
        pricingType: "Free / Premuim",
        pricingDetails: "Free plan for up to 3 social channels; Essentials at $5/month per channel.",
        shortDesc: "AI-powered social media scheduler and caption generator designed to repurpose posts across platforms effortlessly.",
        overview: "Buffer combines social media scheduling with an integrated AI Assistant that drafts engaging captions, suggests hashtags, and adapts posts for LinkedIn, X, Instagram, and Facebook.",
        bestUses: [
            "Generating engaging social media captions and hooks",
            "Repurposing a single blog post into multiple social updates",
            "Scheduling and analyzing post engagement across channels"
        ],
        features: [
            "One-click tone adjustment (professional, casual, witty)",
            "Platform-specific post formatting and character limits",
            "Unified content calendar and analytics dashboard"
        ],
        strengths: [
            "Very affordable with a genuinely useful free plan",
            "Clean, distraction-free user interface"
        ],
        weaknesses: [
            "Less focused on long-form content creation",
            "Advanced analytics require a paid plan"
        ],
        lastUpdated: "November 2026",
        officialUrl: "https://buffer.com/ai-assistant"
    },
    {
        id: "canva-magic",
        logo: "CV",
        logoUrl: "",
        name: "Canva Magic Studio",
        category: "Image Generation",
        bestFor: "Best for Graphic Design",
        pricingType: "Free / Premuim",
        pricingDetails: "Free plan included; Canva Pro at $15/month (Free for eligible students/teachers).",
        shortDesc: "All-in-one visual design suite with AI text-to-image, Magic Eraser, and instant presentation generation.",
        overview: "Canva Magic Studio embeds generative AI tools directly inside Canva's drag-and-drop editor, enabling students, marketers, and creators to design graphics rapidly.",
        bestUses: [
            "Designing social media graphics, posters, and slide decks",
            "Removing unwanted objects or backgrounds from photos",
            "Generating custom illustrations and icons for projects"
        ],
        features: [
            "Magic Media (Text-to-Image and Text-to-Video)",
            "Magic Expand and Background Remover",
            "Thousands of customizable templates"
        ],
        strengths: [
            "Extremely easy for beginners with zero design background",
            "Combines AI generation with full layout editing"
        ],
        weaknesses: [
            "Best AI features require Canva Pro",
            "Less granular control than dedicated pro art models"
        ],
        lastUpdated: "November 2026",
        officialUrl: "https://www.canva.com/magic/"
    }
];