import { BrandProfileState, AutonomousPillar, AutoLearnIteration, CreativeShowcaseItem } from './types';

export const DEFAULT_BRAND_PROFILE: BrandProfileState = {
  brandName: 'Aura Luxe Skincare',
  websiteUrl: 'https://auraluxe.beauty',
  industry: 'DTC E-Commerce',
  tagline: 'Clean clinical barrier repair engineered for modern urban skin',
  targetIcp: {
    personaTitle: 'Urban Skincare Seekers (24 - 38)',
    ageRange: '24-38',
    primaryPainPoint: 'Damaged skin barrier from aggressive peels and pollution',
    dreamOutcome: 'Glass skin glow in 14 days without 10-step routines'
  },
  focusWords: ['barrier repair', 'ceramide complex', 'dermatologist tested', 'clean clinical', 'morning routine', 'glow in 14 days'],
  bannedWords: ['cheap', 'miracle cure', 'overnight miracle', 'harsh acid', 'discount'],
  brandTone: 'Minimalist Luxury',
  assetsUploaded: {
    websiteConnected: true,
    imagesCount: 24,
    videoClipsCount: 8,
    productCatalogLinked: true
  },
  readinessScore: 98,
  autopilotActive: true
};

export const PRESET_BRAND_PROFILES: BrandProfileState[] = [
  DEFAULT_BRAND_PROFILE,
  {
    brandName: 'DevStack AI',
    websiteUrl: 'https://devstack.io',
    industry: 'B2B SaaS',
    tagline: 'Autonomous code review pipelines that catch bugs before production',
    targetIcp: {
      personaTitle: 'Senior Tech Leads & Engineering Managers',
      ageRange: '28-48',
      primaryPainPoint: 'Engineers wasting 15+ hours weekly on tedious manual PR reviews',
      dreamOutcome: 'Ship 4x faster with zero regression bugs and automated PR summaries'
    },
    focusWords: ['pull request velocity', 'zero regressions', 'AI code review', 'latency', 'production ready', 'developer happiness'],
    bannedWords: ['code monkey', 'replaces junior devs', 'guaranteed no bugs'],
    brandTone: 'Authoritative & Calm',
    assetsUploaded: {
      websiteConnected: true,
      imagesCount: 18,
      videoClipsCount: 6,
      productCatalogLinked: true
    },
    readinessScore: 95,
    autopilotActive: true
  },
  {
    brandName: 'NomadFit Mobile',
    websiteUrl: 'https://nomadfit.app',
    industry: 'Mobile Consumer App',
    tagline: 'High-intensity micro-workouts for travelers and busy professionals',
    targetIcp: {
      personaTitle: 'Digital Nomads & Frequent Travelers',
      ageRange: '22-35',
      primaryPainPoint: 'No access to gyms while flying or traveling between hotels',
      dreamOutcome: 'Stay lean and energized with 12-minute room workouts'
    },
    focusWords: ['hotel room workout', 'zero equipment', '12 min fat burn', 'travel fitness', 'portable routine'],
    bannedWords: ['bulk up', 'steroids', 'bodybuilding stage'],
    brandTone: 'High-Energy Gen-Z',
    assetsUploaded: {
      websiteConnected: true,
      imagesCount: 32,
      videoClipsCount: 12,
      productCatalogLinked: false
    },
    readinessScore: 100,
    autopilotActive: true
  },
  {
    brandName: 'CyberShield Gear',
    websiteUrl: 'https://cybershield.tech',
    industry: 'Consumer Tech & Hardware',
    tagline: 'Sleek privacy-first hardware accessories for digital creatives',
    targetIcp: {
      personaTitle: 'Content Creators, Remote Workers & Tech Enthusiasts',
      ageRange: '21-42',
      primaryPainPoint: 'Public wifi eavesdropping and battery drain during mobile creation',
      dreamOutcome: 'Total privacy and infinite battery in a pocket-sized form factor'
    },
    focusWords: ['hardware encrypted', 'privacy first', 'minimal EDC', 'unboxing', 'creator gear', 'zero telemetry'],
    bannedWords: ['hacker', 'illegal', 'cheap plastic', 'spy'],
    brandTone: 'Cyberpunk Minimalist',
    assetsUploaded: {
      websiteConnected: true,
      imagesCount: 40,
      videoClipsCount: 14,
      productCatalogLinked: true
    },
    readinessScore: 99,
    autopilotActive: true
  }
];

export const AUTONOMOUS_PILLARS: AutonomousPillar[] = [
  {
    id: 'auto-generate',
    title: 'Auto-Generate',
    shortTitle: 'Generate',
    action: 'Content written and designed for you',
    description: 'LOVIZA writes and designs posts, posters, carousels, reels with voice-over and blogs from your Brand Profile, in your tone and language, with no prompt writing.',
    telemetryData: '11 content formats',
    keyCapability: 'Your tone and focus words, banned words kept out, native-accent voice-overs, captions on every reel',
    iconName: 'Wand2',
    colorScheme: {
      glow: 'from-primary/25 to-zinc-900/40',
      border: 'border-primary/50',
      badge: 'bg-primary/10 text-primary border-primary/30',
      accent: 'text-primary'
    }
  },
  {
    id: 'auto-post',
    title: 'Auto-Post',
    shortTitle: 'Post',
    action: 'Scheduled on your channels',
    description: 'Everything lands in your weekly Calendar. Review and click POST NOW, or switch Autopost on and LOVIZA publishes to your connected channels for you.',
    telemetryData: 'Review first, or Autopost',
    keyCapability: 'Weekly Calendar, one-click posting, Autopost switch per account',
    iconName: 'Send',
    colorScheme: {
      glow: 'from-primary/20 to-zinc-900/40',
      border: 'border-primary/40',
      badge: 'bg-zinc-800 text-primary border-primary/25',
      accent: 'text-primary'
    }
  },
  {
    id: 'auto-learn',
    title: 'Auto-Learn',
    shortTitle: 'Learn',
    action: 'Learns from every post',
    description: 'After each post, LOVIZA reads the likes, comments, shares and reach your channels report, and notes which hooks, formats and times worked best for your brand.',
    telemetryData: 'Performance analytics',
    keyCapability: 'Per-post results, per-brand learning notes, a content library that grows every week',
    iconName: 'Cpu',
    colorScheme: {
      glow: 'from-primary/25 to-zinc-900/50',
      border: 'border-primary/50',
      badge: 'bg-primary/15 text-primary border-primary/30',
      accent: 'text-primary'
    }
  },
  {
    id: 'auto-strategy',
    title: 'Auto-Build Strategy',
    shortTitle: 'Strategy',
    action: 'A weekly plan that improves',
    description: 'Next week\'s themes, formats and posting times lean towards what your audience responded to, so your content gets more on-brand over time.',
    telemetryData: 'Refreshed every week',
    keyCapability: 'Weekly themes, format mix and timing, built from your own results',
    iconName: 'TrendingUp',
    colorScheme: {
      glow: 'from-primary/25 to-zinc-900/40',
      border: 'border-primary/40',
      badge: 'bg-zinc-800 text-primary border-primary/30',
      accent: 'text-primary'
    }
  }
];

// Illustrative example of the weekly learning loop (no real customer data).
export const AUTO_LEARN_ITERATIONS: AutoLearnIteration[] = [
  {
    iteration: 1,
    contentTitle: 'Week 1 · Product walkthrough reel',
    creativeThumbnail: '/images/landing/fastlane_hero_workspace_1790428612065.webp',
    reach: 'Quick swipes',
    watchTime: 'Shorter intro',
    retentionDropPoint: 'A slow, formal opening',
    aiDiagnosis: 'People scrolled past before the product appeared. Posts with a question in the first line got more comments.',
    strategyEvolution: 'Open with the customer\'s problem in the first second and show the product sooner.',
    nextBatchResult: 'Problem-first hooks across reels and posts',
    growthLift: 'Learning'
  },
  {
    iteration: 2,
    contentTitle: 'Week 2 · Problem-first hook',
    creativeThumbnail: '/images/landing/loviza_viral_saas_creator_1790440812141.webp',
    reach: 'More comments',
    watchTime: 'Softer call to action',
    retentionDropPoint: 'A hard-sell ending',
    aiDiagnosis: 'The new hooks held attention, but the "Buy now" ending felt pushy and fewer people saved the post.',
    strategyEvolution: 'End with a helpful tip and a gentle invite instead of a hard sell.',
    nextBatchResult: 'Tip-style endings and more carousels',
    growthLift: 'Adjusting'
  },
  {
    iteration: 3,
    contentTitle: 'Week 3 · Tip carousel + reel pair',
    creativeThumbnail: '/images/landing/loviza_viral_fashion_dtc_1790440795970.webp',
    reach: 'Most saves & shares',
    watchTime: 'Repeat the format',
    retentionDropPoint: 'Nothing major this week',
    aiDiagnosis: 'Carousels with practical tips were saved and shared the most, and evening posts did better than mornings.',
    strategyEvolution: 'Keep the tip format, post in the evening, and try it in new themes.',
    nextBatchResult: 'More tip carousels, evening slots, two new themes',
    growthLift: 'Locked in'
  }
];

// Sample creatives for fictional brands, showing formats and hook styles.
export const CREATIVE_SHOWCASE: CreativeShowcaseItem[] = [
  {
    id: 'creative-1',
    title: 'The "3 signs" checklist reel',
    brand: 'Aura Luxe Beauty',
    category: 'DTC Skincare',
    format: 'Instagram Reel',
    imageUrl: '/images/landing/loviza_viral_fashion_dtc_1790440795970.webp',
    views: '30s · English',
    likes: '',
    shares: '',
    hookText: '"3 signs your skin barrier needs a break, and what to do tonight."',
    autoLearnedOptimization: 'A numbered list in the first line tells viewers exactly what they get, so they stay to the end.',
    platforms: ['reels','shorts'],
    audioTrack: 'Trending Audio · "Clean Girl Aesthetic #3"'
  },
  {
    id: 'creative-2',
    title: 'The 5-minute checklist',
    brand: 'DevStack AI',
    category: 'B2B Developer Tool',
    format: 'LinkedIn Video',
    imageUrl: '/images/landing/loviza_viral_saas_creator_1790440812141.webp',
    views: '45s · English',
    likes: '',
    shares: '',
    hookText: '"PR reviews taking days? Here\'s a 5-minute checklist your team can use today."',
    autoLearnedOptimization: 'It names a pain the audience feels every week and promises a quick, practical fix.',
    platforms: ['linkedin','shorts'],
    audioTrack: 'Original Sound · "Deep Focus"'
  },
  {
    id: 'creative-3',
    title: 'The no-gym travel workout',
    brand: 'NomadFit Mobile',
    category: 'Consumer Fitness App',
    format: 'YouTube Short',
    imageUrl: '/images/landing/loviza_viral_fitness_creative_1790441350420.webp',
    views: '20s · Hindi',
    likes: '',
    shares: '',
    hookText: '"No gym on your trip? Try this 10-minute hotel-room workout."',
    autoLearnedOptimization: 'It speaks to one specific situation, so the right viewers instantly feel it\'s for them.',
    platforms: ['shorts','reels'],
    audioTrack: 'Upbeat Beat · "Morning Energy"'
  },
  {
    id: 'creative-4',
    title: 'The airport Wi-Fi tip',
    brand: 'CyberShield Gear',
    category: 'Consumer Tech',
    format: 'Product Video',
    imageUrl: '/images/landing/loviza_viral_gadget_creative_1790441361917.webp',
    views: '30s · English',
    likes: '',
    shares: '',
    hookText: '"Before you connect to airport Wi-Fi, do these 2 things."',
    autoLearnedOptimization: 'A useful tip first, the product second: viewers get value even if they don\'t buy.',
    platforms: ['reels','shorts'],
    audioTrack: 'ASMR Studio · "Tactile Unboxing"'
  },
  {
    id: 'creative-5',
    title: 'The ingredient explainer',
    brand: 'Lumora Lab',
    category: 'DTC Skincare',
    format: 'Review Reel',
    imageUrl: '/images/landing/influencer_mia_ugc_1790428624247.webp',
    views: '30s · Hindi',
    likes: '',
    shares: '',
    hookText: '"What\'s actually inside our moisturiser, explained in 30 seconds."',
    autoLearnedOptimization: 'Plain-language transparency builds trust with buyers who read labels.',
    platforms: ['reels','shorts'],
    audioTrack: 'Trending Audio · "Soft Acoustic"'
  },
  {
    id: 'creative-6',
    title: 'The small-budget marketing myth',
    brand: 'GrowthOS',
    category: 'B2B SaaS',
    format: 'Carousel + Reel',
    imageUrl: '/images/landing/influencer_alex_founder_1790428634338.webp',
    views: '40s · English',
    likes: '',
    shares: '',
    hookText: '"Why posting 3 times a week can beat one big ad campaign."',
    autoLearnedOptimization: 'A myth-busting angle sparks comments, and the carousel version gets saved for later.',
    platforms: ['linkedin','reels'],
    audioTrack: 'Original Sound · "Founder Talk"'
  },
];

export const FAQS = [
  {
    question: 'Is LOVIZA a social media management tool for small businesses in India?',
    answer: 'Yes. LOVIZA is built for owners who do not have a marketing team. It writes and designs your Instagram, Facebook, LinkedIn and YouTube content from your website, schedules it, and can post for you (YouTube videos are uploaded only after you approve each one), at a fraction of what a social media management agency charges. Content can be in English or Hindi.'
  },
  {
    question: 'Do I need a social media agency or package if I use LOVIZA?',
    answer: 'Most small businesses use LOVIZA instead of a monthly agency package. You get a full week of posts, posters, carousels and reels from one brand profile, and you approve them before anything goes live.'
  },
  {
    question: 'Which platforms can LOVIZA create and post content for?',
    answer: 'LOVIZA creates content for Instagram, Facebook, LinkedIn and YouTube, and publishes to your connected channels on plans that include posting.'
  },
  {
    question: 'How is LOVIZA different from other AI content tools?',
    answer: 'Most tools wait for you to type a prompt and press generate every day. With LOVIZA you set up your Brand Profile once. It then writes and designs your weekly posts, posters, carousels, reels and blogs, puts them in your Calendar, and can post them for you. It also learns from how each post performs.'
  },
  {
    question: 'What happens after I set up my Brand Profile?',
    answer: 'With Auto-Generate on, LOVIZA writes your content ahead of each week and stores it in your weekly Calendar. With it off, you click Generate Content whenever you want a new batch. You can change this any time.'
  },
  {
    question: 'How does LOVIZA learn what works for my brand?',
    answer: 'After posts go live, LOVIZA reads the results your channels report, such as likes, comments, shares and reach. It notes which hooks, formats and posting times did best for your brand and leans next week\'s content towards them. Every brand learns separately, so your results only shape your content.'
  },
  {
    question: 'Will my content look like generic AI content?',
    answer: 'LOVIZA writes from your own Brand Profile: your products, audience, tone, focus words and banned words. Voice-overs use the native accent of the language, so Hindi sounds Hindi and English sounds English, and each piece stays in one language.'
  },
  {
    question: 'Can I use my own photos and brand details?',
    answer: 'Yes. Your Brand Profile holds your website, product details, audience, tone and the words to use or avoid, and LOVIZA uses them in everything it creates.'
  },
  {
    question: 'Can I review content before it gets posted?',
    answer: 'Yes. With Autopost off, nothing is posted until you review it. Reviewed cards move to Reviewed - Ready to Post, and you click POST NOW on the ones you want. Switch Autopost on and LOVIZA publishes from the Generated tab for you.'
  },
  {
    question: 'How much does LOVIZA cost?',
    answer: 'Plans start at ₹2,499 a month (Starter), or ₹1,499 a month when paid yearly. Growth adds auto-posting and a second brand, and Scale covers up to 20 brands for agencies. You can also generate one week of content once for ₹500.'
  },
  {
    question: 'Who is behind LOVIZA?',
    answer: 'LOVIZA is built by Sharidhs Tech Solutions in Bengaluru, India, and founded by Shashank Bawane. You can reach the team at admin@loviza.click or on WhatsApp at +91 89040 02195.'
  },
  {
    question: 'What do I need to get started with LOVIZA?',
    answer: 'Just your website address. Paste it once and LOVIZA builds your Brand Profile from it, covering your products, audience, tone and colours. You check the details, save, and your first week of content is created.'
  },
  {
    question: 'Can AI write Instagram posts and reels in Hindi?',
    answer: 'Yes. LOVIZA writes posts, posters, carousels and reels in English or Hindi. Hindi voice-overs use a native Hindi accent, and each piece stays in a single language so it reads naturally.'
  },
  {
    question: 'How does LOVIZA compare to hiring a social media agency?',
    answer: 'Agencies usually charge a monthly retainer and work to their own turnaround. LOVIZA plans start at ₹1,499 a month when paid yearly, create a full week of content from your Brand Profile, and learn from your own post results. You keep control by reviewing before anything is posted.'
  },
  {
    question: 'What types of content does LOVIZA create?',
    answer: 'LOVIZA creates image posts, posters, carousels, reels, YouTube videos and blogs. Every piece carries your brand colours, your website and your WhatsApp number.'
  },
  {
    question: 'Does LOVIZA work for any kind of business?',
    answer: 'Yes. LOVIZA works from your Brand Profile, so it suits restaurants, salons, coaching classes, clinics, boutiques, local services and online shops. It is built for small businesses that have no marketing team.'
  },
  {
    question: 'Can LOVIZA post to Instagram and Facebook automatically?',
    answer: 'Yes, on plans that include posting. Connect your Instagram, Facebook, LinkedIn and YouTube channels, review your content, and LOVIZA publishes reviewed cards on their scheduled day. YouTube is the exception: every YouTube upload needs your approval on that specific video and is never posted automatically.'
  }
];
