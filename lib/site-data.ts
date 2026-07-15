export const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Facebook', href: 'https://facebook.com' },
  { label: 'X', href: 'https://x.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' }
];

export const projectAssets = [
  '/assets/1.png',
  '/assets/2.png',
  '/assets/3.png',
  '/assets/4.png',
  '/assets/5.png',
  '/assets/6.png'
];

export const heroStats = [
  { label: 'Trees Planted', value: 128000 },
  { label: 'Volunteers', value: 8400 },
  { label: 'Communities Supported', value: 320 },
  { label: 'Active Projects', value: 48 }
];

export const projects = [
  {
    slug: 'community-recycling-hubs',
    title: 'Community Recycling Hubs',
    description:
      'Neighborhood collection points that reduce waste, create jobs, and fund local sustainability training.',
    category: 'Circular Economy',
    country: 'Rwanda',
    status: 'Active',
    sdgGoal: 'SDG 12',
    budget: 120000,
    startDate: '2025-02-01',
    endDate: '2026-01-30',
    progress: 72,
    image: '/assets/1.png',
    gallery: ['/assets/1.png', '/assets/2.png', '/assets/6.png'],
    videos: []
  },
  {
    slug: 'green-schools-initiative',
    title: 'Green Schools Initiative',
    description:
      'Solar, sanitation, and environmental clubs for schools to build long-term climate literacy.',
    category: 'Education',
    country: 'Kenya',
    status: 'Planning',
    sdgGoal: 'SDG 4',
    budget: 86000,
    startDate: '2025-05-10',
    endDate: '2026-03-01',
    progress: 39,
    image: '/assets/3.png',
    gallery: ['/assets/3.png', '/assets/5.png', '/assets/2.png'],
    videos: []
  },
  {
    slug: 'urban-clean-energy-nodes',
    title: 'Urban Clean Energy Nodes',
    description:
      'Distributed clean energy support for urban households and micro-enterprises.',
    category: 'Clean Energy',
    country: 'Uganda',
    status: 'Active',
    sdgGoal: 'SDG 7',
    budget: 250000,
    startDate: '2024-11-15',
    endDate: '2026-06-30',
    progress: 54,
    image: '/assets/6.png',
    gallery: ['/assets/6.png', '/assets/4.png', '/assets/1.png'],
    videos: []
  }
];

export const newsItems = [
  {
    slug: 'new-recycling-campus-opens',
    title: 'New Recycling Campus Opens in Kigali',
    category: 'Impact',
    author: 'PATU Team',
    date: '2026-06-12',
    image: '/assets/2.png',
    excerpt:
      'A new multi-use recycling campus expands training, sorting, and community outreach capacity.'
  },
  {
    slug: 'youth-climate-leaders-fellowship',
    title: 'Youth Climate Leaders Fellowship Expands',
    category: 'Programs',
    author: 'Programs Desk',
    date: '2026-05-28',
    image: '/assets/3.png',
    excerpt:
      'The fellowship now supports more youth-led solutions across conservation, education, and innovation.'
  },
  {
    slug: 'clean-energy-partnership',
    title: 'Clean Energy Partnership Reaches More Families',
    category: 'Partnerships',
    author: 'Communications',
    date: '2026-04-11',
    image: '/assets/5.png',
    excerpt:
      'Partnership funding helps deploy more accessible clean-energy solutions for vulnerable communities.'
  }
];

export const teamMembers = [
  {
    name: 'Aline Mukamana',
    position: 'Executive Director',
    biography: 'Leads strategy, partnerships, and organizational growth.',
    image: '/assets/3.png'
  },
  {
    name: 'David Mutesi',
    position: 'Programs Lead',
    biography: 'Coordinates projects, field teams, and volunteer operations.',
    image: '/assets/2.png'
  },
  {
    name: 'Fatima Hassan',
    position: 'Partnerships Manager',
    biography: 'Builds alliances with donors, institutions, and community groups.',
    image: '/assets/5.png'
  },
  {
    name: 'Jean Bosco',
    position: 'Operations Manager',
    biography: 'Ensures delivery quality, logistics, and reporting.',
    image: '/assets/6.png'
  }
];

export const galleryItems = [
  { image: '/assets/1.png', type: 'photo', title: 'Recycling drive' },
  { image: '/assets/2.png', type: 'photo', title: 'Community bins' },
  { image: '/assets/3.png', type: 'photo', title: 'Volunteer support' },
  { image: '/assets/5.png', type: 'video', title: 'Waste sorting video' },
  { image: '/assets/6.png', type: 'photo', title: 'Circular materials' }
];
