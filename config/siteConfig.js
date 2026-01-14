// config/siteConfig.js
export const siteConfig = {
  siteName: 'Contract Carpentry & Building Services',
  logo: {
    text: 'Contract Carpentry & Building Services',
    src: 'https://static.wixstatic.com/media/9dd18a_ce79f50476a44745b8fcc0862af56336~mv2.png',
    alt: 'Contract Carpentry & Building Services Logo',
    height: 50,
  },
  metadata: {
    base: {
      title: 'Contract Carpentry & Building Services | High Wycombe, UK',
      description:
        'We at Contract Carpentry have over 15 years experience in delivering seamless, reliable and professional carpentry and building services.',
      icons: {
        icon: [
          { url: '/logo/icons/favicon.ico' },
          { url: '/logo/icons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
          { url: '/logo/icons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        ],
        apple: [
          { url: '/logo/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
        ],
        other: [
          { rel: 'icon', url: '/logo/icons/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
          { rel: 'icon', url: '/logo/icons/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
    },
  },

  fonts: {
    base: `'Open Sans', sans-serif`,
    heading: `'Playfair Display', serif`,
    baseClass: 'font-opensans',
    headingClass: 'font-playfair',
    google: { base: 'Open Sans', heading: 'Playfair Display', accent: 'Open Sans' },
  },

  brand: {
    primary: '#1D2B3A',
    secondary: '#1A1D21',
    accent: '#F2F4F7',
    accentGray: '#D6D9DE',
    background: '#F2F4F7',
    dark: '#1A1D21',
  },

  styles: {
    bgLight: 'bg-[#F2F4F7]',
    bgPrimary: 'bg-[#1D2B3A]',
    bgSecondary: 'bg-[#1A1D21]',
    bgAccent: 'bg-[#F2F4F7]',
    bgAccentGray: 'bg-[#D6D9DE]',
    textPrimary: 'text-[#1A1D21]',
    textMuted: 'text-[#5C6670]',
    textLight: 'text-white',
    borderLight: 'border-[#F2F4F7]',
    borderDark: 'border-[#1D2B3A]',
  },

  banner: {
    show: false,
  },

  nav: {
    links: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/#about' },
      { label: 'Services', href: '/#services' },
      { label: 'Reviews', href: '/#reviews' },
      { label: 'Contact', href: '/contact' },
    ],
  },

  footer: {
    copyright: 'Contract Carpentry & Building Services',
    nav: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/#about' },
      { label: 'Services', href: '/#services' },
      { label: 'Reviews', href: '/#reviews' },
      { label: 'Contact', href: '/contact' },
    ],
    social: {},
    locations: [],
  },

  hero: {
    image: 'https://static.wixstatic.com/media/9dd18a_c2723db2b2df429da095701ac3b58e9d~mv2.jpg/v1/fill/w_1500,h_991,al_c,q_85,enc_avif,quality_auto/9dd18a_c2723db2b2df429da095701ac3b58e9d~mv2.jpg',
    imageAlt: 'Carpentry and building project in High Wycombe',
    heading: 'Contract Carpentry & Building Services',
    subheading: '',
    additionalContent: [],
    ctaText: 'Contact Us',
    ctaHref: '/contact',
    secondaryCtaText: 'View Services',
    secondaryCtaHref: '/#services',
  },

  welcome: {
    heading: 'Contact us today to discuss your project in High Wycombe, London and the Home Counties.',
    content: '',
    image: 'https://static.wixstatic.com/media/9dd18a_314f102ef6534db6a9f0b3e02f920f03~mv2.jpg/v1/fill/w_1500,h_998,al_c,q_85,enc_avif,quality_auto/9dd18a_314f102ef6534db6a9f0b3e02f920f03~mv2.jpg',
    imageAlt: 'Carpentry renovation project',
  },

  services: {
    heading: 'Services',
    subheading: 'Loft conversions, extensions, renovations and more across High Wycombe and the Home Counties.',
    items: [
      {
        title: 'Loft Conversions',
        description: 'Make the most of your space with a well-built loft conversion and quality finishes.',
        icon: 'home',
        features: [],
      },
      {
        title: 'Extensions',
        description: 'Single-storey and multi-room extensions that blend with your existing home.',
        icon: 'building',
        features: [],
      },
      {
        title: 'Renovations',
        description: 'Refresh and rework your home with practical, durable renovation work.',
        icon: 'hammer',
        features: [],
      },
      {
        title: 'New Builds',
        description: 'From structural carpentry through to final details, handled with care.',
        icon: 'ruler',
        features: [],
      },
      {
        title: 'Kitchen Fitting',
        description: 'Professional kitchen installations with clean joinery and tidy finishes.',
        icon: 'sofa',
        features: [],
      },
      {
        title: 'Bathroom Installations & Vanities',
        description: 'Bathroom carpentry, vanities and built-ins tailored to the space.',
        icon: 'wrench',
        features: [],
      },
      {
        title: 'Floor Fitting',
        description: 'Floor fitting and finishing carried out with precision and care.',
        icon: 'paintbrush',
        features: [],
      },
    ],
  },

  servicesPage: {
    heading: 'Services',
    intro: 'From loft conversions to new builds, we deliver reliable carpentry and building services tailored to your home.',
    mainServices: [
      {
        title: 'Loft Conversions',
        description: 'Create practical space with structural work and clean finishing.',
        icon: 'shelf',
        image: 'https://static.wixstatic.com/media/3625c0_7e593247303b4aaeb52b4f8a45ff230f~mv2.jpg/v1/crop/x_1376,y_0,w_5504,h_5504/fill/w_560,h_560,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/DP1.jpg',
      },
      {
        title: 'Extensions',
        description: 'Build single-storey and multi-room extensions that fit your needs.',
        icon: 'wardrobe',
        image: 'https://static.wixstatic.com/media/3625c0_9f55b73e534e4390b9e37187eed7872f~mv2.jpg/v1/crop/x_1376,y_0,w_5504,h_5504/fill/w_560,h_560,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/DSC_5656_JPG.jpg',
      },
      {
        title: 'Renovations',
        description: 'Transform rooms and whole properties with dependable workmanship.',
        icon: 'panel',
        image: 'https://static.wixstatic.com/media/9dd18a_314f102ef6534db6a9f0b3e02f920f03~mv2.jpg/v1/fill/w_1500,h_998,al_c,q_85,enc_avif,quality_auto/9dd18a_314f102ef6534db6a9f0b3e02f920f03~mv2.jpg',
      },
      {
        title: 'New Builds',
        description: 'Full carpentry and building support from start to finish.',
        icon: 'tv',
        image: 'https://static.wixstatic.com/media/9dd18a_c2723db2b2df429da095701ac3b58e9d~mv2.jpg/v1/fill/w_981,h_648,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/9dd18a_c2723db2b2df429da095701ac3b58e9d~mv2.jpg',
      },
      {
        title: 'Kitchen Fitting',
        description: 'Professional kitchen installations with clean joinery and tidy finishes.',
        icon: 'sofa',
        image: 'https://static.wixstatic.com/media/3625c0_7e593247303b4aaeb52b4f8a45ff230f~mv2.jpg/v1/crop/x_1376,y_0,w_5504,h_5504/fill/w_560,h_560,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/DP1.jpg',
      },
      {
        title: 'Bathroom Installations & Vanities',
        description: 'Bathroom carpentry, vanities and built-ins tailored to the space.',
        icon: 'wrench',
        image: 'https://static.wixstatic.com/media/3625c0_d0273549db3c415aa1de8bbbfff51b00~mv2.jpeg/v1/crop/x_214,y_0,w_1317,h_1200/fill/w_614,h_560,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/WhatsApp%20Image%202022-09-24%20at%209_53_29%20AM.jpeg',
      },
      {
        title: 'Floor Fitting',
        description: 'Floor fitting and finishing carried out with precision and care.',
        icon: 'paintbrush',
        image: '/img/3625c0_2dae0b9f6cba40e9bcd40703be342d87~mv2.avif',
      },
    ],
    additionalServices: [
      'Kitchen Fitting',
      'Bathroom Installations & Vanities',
      'Floor Fitting',
      'Single Storey Extensions',
      'Carpentry in High Wycombe',
    ],
  },

  portfolio: {
    heading: 'Project Gallery',
    intro: 'A small selection of recent work across High Wycombe, London and the Home Counties.',
    categories: [
      {
        title: 'Kitchen Fitting',
        image: 'https://static.wixstatic.com/media/3625c0_7e593247303b4aaeb52b4f8a45ff230f~mv2.jpg/v1/crop/x_1376,y_0,w_5504,h_5504/fill/w_560,h_560,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/DP1.jpg',
        slug: 'kitchen-fitting',
      },
      {
        title: 'Extensions & Renovations',
        image: 'https://static.wixstatic.com/media/3625c0_9f55b73e534e4390b9e37187eed7872f~mv2.jpg/v1/crop/x_1376,y_0,w_5504,h_5504/fill/w_560,h_560,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/DSC_5656_JPG.jpg',
        slug: 'extensions-renovations',
      },
      {
        title: 'Bathroom Installations',
        image: 'https://static.wixstatic.com/media/3625c0_d0273549db3c415aa1de8bbbfff51b00~mv2.jpeg/v1/crop/x_214,y_0,w_1317,h_1200/fill/w_614,h_560,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/WhatsApp%20Image%202022-09-24%20at%209_53_29%20AM.jpeg',
        slug: 'bathroom-installations',
      },
      {
        title: 'Carpentry & Building',
        image: 'https://static.wixstatic.com/media/9dd18a_c2723db2b2df429da095701ac3b58e9d~mv2.jpg/v1/fill/w_1500,h_991,al_c,q_85,enc_avif,quality_auto/9dd18a_c2723db2b2df429da095701ac3b58e9d~mv2.jpg',
        slug: 'carpentry-building',
      },
    ],
  },

  whyChooseUs: {
    heading: 'Why Choose Us',
    subheading: 'Seamless, reliable and professional service you can trust.',
    items: [
      {
        title: 'Seamless, Reliable Service',
        description: 'We aim to deliver seamless, reliable and professional carpentry and building services for every project.',
        icon: 'users',
      },
      {
        title: 'Value Added Craftsmanship',
        description: 'We provide value added carpentry and building services and aim to exceed expectations through exceptional performance.',
        icon: 'award',
      },
      {
        title: 'Family-Run & Fully Insured',
        description: 'We are a small family business of builders, fully insured and based in High Wycombe.',
        icon: 'shield',
      },
    ],
  },

  about: {
    heading: 'About Us',
    content:
      'We at Contract Carpentry have over 15 years experience in delivering seamless, reliable and professional carpentry and building services.\n\nWe are a small family business of builders, fully insured, based in High Wycombe and covering London and the Home Counties.\n\nWe are a leader in providing value added carpentry and building services to our customers and aim to exceed expectations through exceptional performance.',
    image: 'https://static.wixstatic.com/media/9dd18a_314f102ef6534db6a9f0b3e02f920f03~mv2.jpg/v1/fill/w_1500,h_998,al_c,q_85,enc_avif,quality_auto/9dd18a_314f102ef6534db6a9f0b3e02f920f03~mv2.jpg',
    imageAlt: 'Carpentry and building team at work',
    features: [
      'Over 15 years experience',
      'Fully insured',
      'Based in High Wycombe',
      'Covering London and the Home Counties',
    ],
    stats: [
      { value: '15+', label: 'Years Experience' },
      { value: 'Family-Run', label: 'Local Business' },
      { value: 'Fully Insured', label: 'Peace of Mind' },
    ],
    values: [
      {
        title: 'Seamless, Reliable Service',
        description: 'We aim to deliver seamless, reliable and professional carpentry and building services to fulfil all of your needs.',
        icon: 'users',
      },
      {
        title: 'Value Added Work',
        description: 'We are a leader in providing value added carpentry and building services to our customers.',
        icon: 'award',
      },
      {
        title: 'Local & Fully Insured',
        description: 'We are a small family business of builders, fully insured, based in High Wycombe.',
        icon: 'shield',
      },
    ],
    team: [],
    teamPhoto: 'https://static.wixstatic.com/media/9dd18a_c2723db2b2df429da095701ac3b58e9d~mv2.jpg/v1/fill/w_981,h_648,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/9dd18a_c2723db2b2df429da095701ac3b58e9d~mv2.jpg',
  },

  gallery: {
    heading: 'Featured Projects',
    subheading: 'A selection of recent work',
    images: [
      {
        src: 'https://static.wixstatic.com/media/3625c0_7e593247303b4aaeb52b4f8a45ff230f~mv2.jpg/v1/crop/x_1376,y_0,w_5504,h_5504/fill/w_560,h_560,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/DP1.jpg',
        alt: 'Kitchen fitting project',
        category: 'kitchen-fitting',
      },
      {
        src: 'https://static.wixstatic.com/media/3625c0_9f55b73e534e4390b9e37187eed7872f~mv2.jpg/v1/crop/x_1376,y_0,w_5504,h_5504/fill/w_560,h_560,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/DSC_5656_JPG.jpg',
        alt: 'Extension and renovation work',
        category: 'renovations',
      },
      {
        src: 'https://static.wixstatic.com/media/3625c0_d0273549db3c415aa1de8bbbfff51b00~mv2.jpeg/v1/crop/x_214,y_0,w_1317,h_1200/fill/w_614,h_560,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/WhatsApp%20Image%202022-09-24%20at%209_53_29%20AM.jpeg',
        alt: 'Bathroom installation and vanity',
        category: 'bathroom-installations',
      },
      {
        src: 'https://static.wixstatic.com/media/9dd18a_314f102ef6534db6a9f0b3e02f920f03~mv2.jpg/v1/fill/w_1500,h_998,al_c,q_85,enc_avif,quality_auto/9dd18a_314f102ef6534db6a9f0b3e02f920f03~mv2.jpg',
        alt: 'Home renovation project',
        category: 'renovations',
      },
      {
        src: 'https://static.wixstatic.com/media/9dd18a_c2723db2b2df429da095701ac3b58e9d~mv2.jpg/v1/fill/w_1500,h_991,al_c,q_85,enc_avif,quality_auto/9dd18a_c2723db2b2df429da095701ac3b58e9d~mv2.jpg',
        alt: 'Carpentry and building work',
        category: 'carpentry-building',
      },
      {
        src: '/img/3625c0_28d31ef605fb43eeb1950d1b2fa82b25~mv2.avif',
        alt: 'Bathroom installation project',
        category: 'bathroom-installations',
      },
      {
        src: '/img/3625c0_39f748fcb816447fb425562f5d2bc84f~mv2.avif',
        alt: 'Bathroom vanity and fittings',
        category: 'bathroom-installations',
      },
      {
        src: '/img/3625c0_546b1a3f0c9d49c98188b5f88d33755b~mv2.avif',
        alt: 'Bathroom installation detail',
        category: 'bathroom-installations',
      },
      {
        src: '/img/3625c0_6e78eb06c78c41b4bde9d1236fea5afd~mv2.avif',
        alt: 'Bathroom installation finish',
        category: 'bathroom-installations',
      },
      {
        src: '/img/3625c0_7371a6116fe744849bf5ebe24d841105~mv2.avif',
        alt: 'Bathroom joinery and fitout',
        category: 'bathroom-installations',
      },
      {
        src: '/img/3625c0_8ef8afff8ca24fe989e0c5f9b0a89642~mv2.avif',
        alt: 'Bathroom installation work',
        category: 'bathroom-installations',
      },
      {
        src: '/img/3625c0_96426859eb8e45309fb613ce7380382f~mv2.avif',
        alt: 'Bathroom renovation detail',
        category: 'bathroom-installations',
      },
      {
        src: '/img/3625c0_a5dfb9a5156b41129b4c34cd461c6aca~mv2 (1).avif',
        alt: 'Bathroom cabinetry install',
        category: 'bathroom-installations',
      },
      {
        src: '/img/3625c0_a5dfb9a5156b41129b4c34cd461c6aca~mv2.avif',
        alt: 'Bathroom cabinetry and storage',
        category: 'bathroom-installations',
      },
      {
        src: '/img/3625c0_d0273549db3c415aa1de8bbbfff51b00~mv2.avif',
        alt: 'Bathroom installation and vanity',
        category: 'bathroom-installations',
      },
      {
        src: '/img/3625c0_f55818584d084d9e8ff2268f9734d54b~mv2.avif',
        alt: 'Bathroom renovation work',
        category: 'bathroom-installations',
      },
      {
        src: '/img/9dd18a_05cfee1cc92446b0b146c6592742bc8c~mv2.avif',
        alt: 'Bathroom installation project view',
        category: 'bathroom-installations',
      },
      {
        src: '/img/9dd18a_aefc59748a764d6e8b5c608b57840c4b~mv2.avif',
        alt: 'Bathroom installation project finish',
        category: 'bathroom-installations',
      },
      {
        src: '/img/9dd18a_c2723db2b2df429da095701ac3b58e9d~mv2 (1).avif',
        alt: 'Bathroom installation project detail',
        category: 'bathroom-installations',
      },
      {
        src: '/img/9dd18a_c2723db2b2df429da095701ac3b58e9d~mv2.avif',
        alt: 'Bathroom installation project',
        category: 'bathroom-installations',
      },
      {
        src: '/img/3625c0_0a1d669d910b48148277d6e2759c9171~mv2.avif',
        alt: 'Extension build project detail',
        category: 'extensions',
      },
      {
        src: '/img/3625c0_7216b145d40547469873252a2ea89d6d~mv2.avif',
        alt: 'Extension build project',
        category: 'extensions',
      },
      {
        src: '/img/3625c0_bc01896f8bcc4f3a9493e3b92afeff7f~mv2.avif',
        alt: 'Extension renovation work',
        category: 'extensions',
      },
      {
        src: '/img/3625c0_cfd08e13737a43559ba09af68cd2edd2~mv2.avif',
        alt: 'Extension project exterior',
        category: 'extensions',
      },
    ],
  },

  testimonials: {
    heading: 'Reviews',
    subheading: 'Customer reviews are available on request.',
    intro: '',
    entries: [
      {
        name: 'Ray Fuell',
        location: 'Google Reviews',
        rating: 5,
        quote:
          'Dave built us a five door wardrobe with a four draw unit and a separate two door wardrobe all from some very sketchy drawings I had made. His attention to detail, quality of work and his strong work ethic ensured that he delivered exactly what we wanted.',
      },
      {
        name: 'Alex Scott',
        location: 'Google Reviews',
        rating: 5,
        quote:
          'Dave has just installed our new Wren kitchen having just built cupboards in utility room, bedroom and hall, and relaid our solid beech floor. He is a real craftsman as well as a nice guy to have around your home. I thoroughly recommend Dave.',
      },
      {
        name: 'Perry Brahan',
        location: 'Google Reviews',
        rating: 5,
        quote:
          'Had David from Contract Carpentry over to do a kitchen refurb for us and so pleased we did. He and his chaps were courteous, careful, reliable, on time, on budget, and always made sure everything was left clean and tidy. His attention to detail made all the difference.',
      },
      {
        name: 'Lorna Austin',
        location: 'Google Reviews',
        rating: 5,
        quote:
          'We are pleased to have been involved with David Pusey re fitting our Schuller kitchens for many years and have received very positive feedback from clients for his work, attitude and reliability.',
      },
      {
        name: 'Dave Durrant',
        location: 'Google Reviews',
        rating: 5,
        quote: 'Contract Carpentry fitted a couple of kitchens for me to a high standard. Very satisfied.',
      },
      {
        name: 'Sion Owen',
        location: 'Google Reviews',
        rating: 5,
        quote: "Did a great job on our doors, stairs and skirting. Friendly and knows what he's doing.",
      },
    ],
  },

  contact: {
    heading: 'Contact Us',
    subheading: 'Call or email to discuss your project. Based in High Wycombe and covering London and the Home Counties.',
    phone: '07852 138 375',
    email: 'david@contractcarpentry.co.uk',
    serviceArea: 'High Wycombe, London and the Home Counties',
    locations: [],
    hours: [],
    form: {
      heading: 'Get In Touch',
      fields: {
        name: { label: 'Name', placeholder: 'Your name' },
        email: { label: 'Email', placeholder: 'you@example.com' },
        phone: { label: 'Phone', placeholder: 'Your phone number' },
        service: {
          label: 'Service Interested In',
          options: [
            'Loft Conversions',
            'Extensions',
            'Renovations',
            'New Builds',
            'Kitchen Fitting',
            'Bathroom Installations & Vanities',
            'Floor Fitting',
            'Other',
          ],
        },
        message: { label: 'Message', placeholder: 'Tell us about your project...' },
      },
      button: 'Send Message',
    },
  },

  cta: {
    heading: 'In need of an estimate or advice?',
    subheading: 'Contact us now',
    phone: '07852 138 375',
    buttonText: 'Contact Us Now',
    buttonHref: '/contact',
    secondaryButtonText: 'Call Us',
    secondaryButtonHref: 'tel:07852138375',
  },

  updates: {
    heading: 'Updates',
    intro: 'Check back soon for the latest projects and updates.',
    instagramHandle: '',
    instagramUrl: '',
  },
};
