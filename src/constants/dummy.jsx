export const dummyData = {
  navbar: {
    logo: 'LuxeSync',
    navLinks: ['Features', 'OTA Sync', 'Direct Bookings', 'Automation', 'Pricing'],
    cta: 'Book a Demo'
  },
  hero: {
    title: 'Hotel management made effortless.',
    subtitle: 'LuxeSync centralizes reservations, channel management, and guest communication into one intuitive dashboard. Save hours weekly and watch your revenue grow.',
    stats: [
      { label: 'Properties', value: '2,500+' },
      { label: 'Check-ins/day', value: '150,000+' },
      { label: 'Time Saved', value: '20 hrs/wk' }
    ],
    features: [
      { icon: '📊', text: 'Real-time dashboard' },
      { icon: '💬', text: 'Guest messaging' },
      { icon: '🔄', text: 'Channel sync' }
    ]
  },
  features: {
    title: 'Everything you need to run a modern hotel.',
    subtitle: 'From reservations to reviews, LuxeSync streamlines every aspect of your operation with elegant, easy-to-use tools.',
    featuresList: [
      { icon: '🎨', title: 'Brandable Booking Engine', description: 'A beautiful, mobile-first booking engine that matches your hotel website perfectly.' },
      { icon: '📲', title: 'Unified Inbox', description: 'Manage all guest messages from Booking.com, Airbnb, WhatsApp, and email in one place.' },
      { icon: '⚡', title: 'Smart Housekeeping', description: 'Track room status, assign tasks, and update cleaning statuses in real-time.' },
      { icon: '📈', title: 'Revenue Reports', description: 'See your key metrics at a glance: ADR, RevPAR, and occupancy trends.' },
      { icon: '🔑', title: 'Digital Check-in', description: 'Let guests skip the front desk with secure mobile check-in and digital keys.' },
      { icon: '⭐', title: 'Review Management', description: 'Monitor and respond to reviews from Google, TripAdvisor, and more.' }
    ],
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1920&q=80'
  },
  channelSync: {
    title: 'Never double-book again.',
    subtitle: 'LuxeSync connects to 200+ OTAs and updates your availability and rates instantly across all channels.',
    channels: [
      'Booking.com', 'Airbnb', 'Expedia', 'Agoda', 'Google Hotels', 'Trip.com'
    ],
    stats: [
      { label: 'Reduction in Overbooking', value: '95%' },
      { label: 'Avg. Rate Increase', value: '+12%' },
      { label: 'Channels', value: '200+' }
    ],
    image: 'https://images.unsplash.com/photo-1498579397066-22750a3cb464?w=1920&q=80'
  },
  directBookings: {
    title: 'Own Your Guests & Stop Paying Commissions.',
    subtitle: 'Unlike third-party OTAs that charge up to 20% on every stay, LuxeSync equips you with a branded, commission-free booking engine that converts visitors into direct hotel guests.',
    roomTypes: {
      standard: { name: 'Standard Room', otaRate: 120, directRate: 110, label: 'Standard Queen Room (OTA: $120/nt | Direct: $110/nt)' },
      deluxe: { name: 'Deluxe Suite', otaRate: 160, directRate: 145, label: 'Deluxe King Suite (OTA: $160/nt | Direct: $145/nt)' },
      penthouse: { name: 'Ocean Penthouse', otaRate: 300, directRate: 270, label: 'Oceanfront Penthouse (OTA: $300/nt | Direct: $270/nt)' }
    },
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1920&q=80'
  },
  automation: {
    title: 'Automate the boring stuff.',
    subtitle: 'Set up automated messages, pricing rules, and reminders so you can focus on hospitality, not admin.',
    automationList: [
      { icon: '📧', title: 'Pre-arrival emails', desc: 'Send check-in info, directions, and upsell offers 3 days before arrival.' },
      { icon: '💬', title: 'WhatsApp Check-in', desc: 'Let guests complete registration and send ID photos via WhatsApp.' },
      { icon: '📊', title: 'Dynamic Pricing', desc: 'Auto-adjust rates based on demand, season, and local events.' },
      { icon: '⭐', title: 'Review requests', desc: 'Automatically ask happy guests to leave a review after check-out.' }
    ]
  },
  trust: {
    title: 'Trusted by hoteliers worldwide.',
    testimonials: [
      {
        quote: 'We switched from 3 different tools to LuxeSync and immediately saved 15 hours per week on admin. Our ADR went up 18% in the first 3 months.',
        author: 'Maria Santos',
        role: 'General Manager',
        hotel: 'Boutique Hotel Lisbon'
      },
      {
        quote: 'The channel manager is rock solid. We haven\'t had a single overbooking in 8 months. The support team is amazing too.',
        author: 'James Chen',
        role: 'Owner',
        hotel: 'Downtown Suites NYC'
      },
      {
        quote: 'Finally, a PMS that doesn\'t feel like it\'s from 2005. The UI is beautiful and our staff learned it in a day.',
        author: 'Sophie Martin',
        role: 'Operations Director',
        hotel: 'Alpine Resorts Switzerland'
      }
    ],
    logos: ['🏨', '💎', '🌊', '🏙️', '⛰️', '🌴']
  },
  faq: {
    title: 'Frequently Asked Questions',
    questions: [
      { q: 'How long does it take to set up?', a: 'Most hotels are fully set up and trained within 7 days. We provide white-glove onboarding and data migration from your old system.' },
      { q: 'Can I import my existing reservations?', a: 'Yes! Our team will help you migrate all future reservations, guest data, and historical reporting from your current PMS.' },
      { q: 'Do you integrate with my existing tools?', a: 'LuxeSync integrates with 200+ OTAs, plus popular tools like Stripe, Mailchimp, QuickBooks, and many more.' },
      { q: 'Is there a contract?', a: 'No long-term contracts required. You can cancel anytime with 30 days notice.' },
      { q: 'What kind of support do you offer?', a: '24/7 chat and email support, plus a dedicated account manager for properties with 50+ rooms.' }
    ]
  },
  leadForm: {
    title: 'See LuxeSync in action.',
    subtitle: 'Fill out the form and our team will reach out within 24 hours to schedule a personalized demo.',
    fields: [
      { name: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe' },
      { name: 'email', label: 'Work Email', type: 'email', placeholder: 'you@hotel.com' },
      { name: 'hotel', label: 'Hotel Name', type: 'text', placeholder: 'Grand Luxury Hotel' },
      { name: 'rooms', label: 'Number of Rooms', type: 'select', options: ['1-20', '21-50', '51-100', '100+'] }
    ],
    buttonText: 'Request Demo'
  },
  footer: {
    logo: 'LuxeSync',
    description: 'The modern hotel operating system.',
    sections: [
      { title: 'Product', links: ['Features', 'Integrations', 'Pricing', 'Updates'] },
      { title: 'Company', links: ['About', 'Careers', 'Blog', 'Contact'] },
      { title: 'Resources', links: ['Help Center', 'API Docs', 'Status', 'Community'] }
    ],
    copyright: '© 2026 LuxeSync. All rights reserved.'
  }
};
