const dailyRate = 50;
const phoneDisplay = '+234 906 510 2421';

export const SITE = {
  name: 'Your Nigeria Guide',
  guideName: 'Benjamin',
  guideFullName: 'Adebayo Benjamin',
  phoneDisplay,
  phoneE164: '+2349065102421',
  whatsappUrl:
    'https://wa.me/2349065102421?text=Hello%20Benjamin%2C%20I%20found%20Your%20Nigeria%20Guide%20online.%20I%20am%20interested%20in%20a%20guided%20trip%20in%20Nigeria.%20Can%20you%20help%20me%20plan%20it%3F',
  dailyRate,
  price: `USD ${dailyRate} per day`,

  // Canonical domain (no trailing slash). Used to build canonical + Open Graph URLs.
  domain: 'https://www.yournigeriaguide.com',
  siteUrl: 'https://www.yournigeriaguide.com/',

  // Default metadata (homepage). Individual pages can override via BaseLayout props.
  title: 'Private Tour Guide in Nigeria | Your Nigeria Guide',
  description:
    `Plan a private trip with Adebayo Benjamin, a Lagos-based tour guide in Nigeria. Guiding costs USD ${dailyRate} a day. Ask about tours and airport pickup on WhatsApp.`,

  // Open Graph / social share image (1200x630).
  ogImage: '/images/og/your-nigeria-guide-og.jpg',
  ogImageAlt: 'Your Nigeria Guide with Benjamin on a Lagos rooftop and his WhatsApp contact details',
};

// Single source of truth for the FAQ. Used both for the visible FAQ section
// and the FAQPage JSON-LD so the two can never drift apart.
export const FAQ = [
  {
    q: 'How do I contact Benjamin?',
    a: `The easiest way is WhatsApp at ${SITE.phoneDisplay}. Send your travel dates, group size, and what you would like to do in Nigeria, and Benjamin will reply with practical advice.`,
  },
  {
    q: 'How much does Benjamin charge?',
    a: `The guiding fee is ${SITE.price}. Extra costs such as transport, meals, entrance fees, and accommodation are separate. Message Benjamin with your plans so he can explain what to expect.`,
  },
  {
    q: 'Can Benjamin help with Nigeria visa information?',
    a: 'Benjamin can help with practical travel preparation, local contact details, itinerary planning, arrival help, and invitation letter support where appropriate. Visa rules can change, so always confirm current requirements with Nigeria Immigration Service or an official Nigerian embassy or consulate before booking travel.',
  },
  {
    q: 'Does Benjamin guide in Lagos?',
    a: 'Yes. Benjamin can help with Lagos tours, local transport, markets, food, beaches, culture, and practical first-day support for visitors arriving in Lagos, Nigeria.',
  },
];
