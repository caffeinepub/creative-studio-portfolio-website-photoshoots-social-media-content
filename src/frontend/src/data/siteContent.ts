// Centralized site content - Edit this file to update your website content
// After making changes, rebuild and redeploy the frontend

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'photoshoot' | 'social-media';
  description: string;
  imageUrl: string;
}

export interface ServiceItem {
  iconKey: 'camera' | 'sparkles' | 'trending-up';
  title: string;
  description: string;
  features: string[];
}

export interface StatItem {
  iconKey: 'users' | 'zap' | 'award';
  label: string;
  value: string;
}

export interface SocialLink {
  platform: 'instagram' | 'linkedin';
  url: string;
  label: string;
}

export const siteContent = {
  // Header & Navigation
  header: {
    brandName: 'Studio',
    logoAlt: 'Creative Studio Logo',
    navLinks: [
      { id: 'home', label: 'Home' },
      { id: 'services', label: 'Services' },
      { id: 'portfolio', label: 'Portfolio' },
      { id: 'about', label: 'About' },
      { id: 'contact', label: 'Contact' }
    ],
    ctaLabel: 'Get in Touch'
  },

  // Hero Section
  hero: {
    badgeText: 'Creative Studio',
    headline: 'Stunning Visuals That Tell Your Story',
    subheadline: 'We create captivating photoshoots and engaging social media content that elevate your brand and connect with your audience.',
    primaryButtonLabel: 'View Our Work',
    secondaryButtonLabel: 'Get in Touch'
  },

  // Services Section
  services: {
    sectionTitle: 'What We Do',
    sectionSubtitle: 'We specialize in creating visual content that captures attention and drives engagement',
    items: [
      {
        iconKey: 'camera' as const,
        title: 'Professional Photoshoots',
        description: 'From fashion editorials to product photography, we capture stunning images that showcase your brand in the best light. Our experienced photographers bring creativity and technical expertise to every shoot.',
        features: ['Fashion & Editorial', 'Product Photography', 'Portrait Sessions', 'Lifestyle Shoots']
      },
      {
        iconKey: 'sparkles' as const,
        title: 'Social Media Content',
        description: 'Engaging content designed specifically for social platforms. We create scroll-stopping visuals and videos optimized for Instagram, TikTok, and more to maximize your reach and engagement.',
        features: ['Instagram Reels & Stories', 'TikTok Content', 'Feed Posts & Carousels', 'Content Strategy']
      },
      {
        iconKey: 'trending-up' as const,
        title: 'Brand Development',
        description: 'Build a cohesive visual identity that resonates with your audience. We help develop your brand aesthetic through consistent, high-quality content that tells your unique story.',
        features: ['Visual Identity', 'Content Planning', 'Brand Guidelines', 'Creative Direction']
      }
    ] as ServiceItem[]
  },

  // Portfolio Section
  portfolio: {
    sectionTitle: 'Our Work',
    sectionSubtitle: 'A showcase of our recent projects and creative collaborations',
    categoryLabels: {
      photoshoot: 'Photoshoot',
      'social-media': 'Social Media'
    },
    items: [
      {
        id: '1',
        title: 'Urban Fashion Editorial',
        category: 'photoshoot' as const,
        description: 'A dynamic fashion photoshoot capturing the essence of modern streetwear against urban backdrops. Shot on location in downtown, featuring bold styling and natural lighting.',
        imageUrl: '/assets/generated/hero-banner.dim_1920x1080.png'
      },
      {
        id: '2',
        title: 'Brand Launch Campaign',
        category: 'social-media' as const,
        description: 'Complete social media content package for a lifestyle brand launch. Includes Instagram stories, reels, and feed posts designed for maximum engagement and brand consistency.',
        imageUrl: '/assets/generated/service-icons.dim_512x512.png'
      },
      {
        id: '3',
        title: 'Product Photography Series',
        category: 'photoshoot' as const,
        description: 'Clean, minimalist product photography showcasing luxury accessories. Studio lighting and careful composition highlight texture and craftsmanship.',
        imageUrl: '/assets/generated/hero-banner.dim_1920x1080.png'
      },
      {
        id: '4',
        title: 'Instagram Reel Series',
        category: 'social-media' as const,
        description: 'High-energy social media content optimized for Instagram Reels. Fast-paced editing, trending audio, and eye-catching visuals designed to stop the scroll.',
        imageUrl: '/assets/generated/service-icons.dim_512x512.png'
      },
      {
        id: '5',
        title: 'Portrait Session',
        category: 'photoshoot' as const,
        description: 'Professional portrait photography for personal branding. Natural expressions captured in a relaxed environment with beautiful natural light.',
        imageUrl: '/assets/generated/hero-banner.dim_1920x1080.png'
      },
      {
        id: '6',
        title: 'TikTok Content Strategy',
        category: 'social-media' as const,
        description: 'Creative TikTok content series featuring trending formats and authentic storytelling. Designed to build community and drive engagement.',
        imageUrl: '/assets/generated/service-icons.dim_512x512.png'
      },
      {
        id: '7',
        title: 'Editorial Lifestyle Shoot',
        category: 'photoshoot' as const,
        description: 'Lifestyle photography capturing authentic moments and genuine emotions. Perfect for editorial use and brand storytelling.',
        imageUrl: '/assets/generated/hero-banner.dim_1920x1080.png'
      },
      {
        id: '8',
        title: 'Social Media Templates',
        category: 'social-media' as const,
        description: 'Custom-designed social media templates for consistent brand presence across platforms. Includes stories, posts, and carousel designs.',
        imageUrl: '/assets/generated/service-icons.dim_512x512.png'
      }
    ] as PortfolioItem[]
  },

  // About Section
  about: {
    sectionTitle: 'About Our Studio',
    paragraphs: [
      'We\'re a creative studio passionate about visual storytelling. Our team combines artistic vision with technical expertise to create content that not only looks beautiful but also drives real results for your brand.',
      'From high-end photoshoots to viral social media content, we bring fresh perspectives and innovative approaches to every project. We believe in the power of authentic, engaging visuals to connect brands with their audiences.',
      'Whether you\'re launching a new product, building your personal brand, or refreshing your social media presence, we\'re here to bring your vision to life with creativity and professionalism.'
    ],
    stats: [
      { iconKey: 'users' as const, label: 'Happy Clients', value: '100+' },
      { iconKey: 'zap' as const, label: 'Projects Completed', value: '500+' },
      { iconKey: 'award' as const, label: 'Years Experience', value: '5+' }
    ] as StatItem[]
  },

  // Contact Section
  contact: {
    sectionTitle: 'Let\'s Create Together',
    sectionSubtitle: 'Ready to elevate your brand with stunning visuals? Get in touch and let\'s discuss your project.',
    email: 'hello@creativestudio.com',
    cardTitle: 'Get in Touch',
    cardDescription: 'Send us an email and we\'ll get back to you within 24 hours',
    sendEmailButtonLabel: 'Send Email',
    copyEmailButtonLabel: 'Copy Email',
    copiedLabel: 'Copied!',
    infoItems: [
      { title: 'Response Time', description: 'Within 24 hours' },
      { title: 'Project Timeline', description: '2-4 weeks typical' },
      { title: 'Consultation', description: 'Free initial call' }
    ]
  },

  // Footer
  footer: {
    brandName: 'Studio',
    logoAlt: 'Creative Studio Logo',
    brandDescription: 'Creating stunning visuals and engaging social media content for brands that want to stand out.',
    quickLinksTitle: 'Quick Links',
    quickLinks: [
      { href: '#services', label: 'Services' },
      { href: '#portfolio', label: 'Portfolio' },
      { href: '#about', label: 'About' },
      { href: '#contact', label: 'Contact' }
    ],
    contactTitle: 'Get in Touch',
    email: 'hello@creativestudio.com',
    socialLinks: [
      {
        platform: 'instagram' as const,
        url: 'https://instagram.com',
        label: 'Instagram'
      },
      {
        platform: 'linkedin' as const,
        url: 'https://linkedin.com',
        label: 'LinkedIn'
      }
    ] as SocialLink[],
    copyrightText: 'Creative Studio. All rights reserved.'
  }
};
