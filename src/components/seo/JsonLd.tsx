import React from 'react';

interface JsonLdProps {
  data: Record<string, any>;
}

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function getRootSchema(baseUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'YogaStudio',
        '@id': `${baseUrl}/#organization`,
        name: 'RBS Yoga Studio',
        alternateName: 'RBS Yoga Shala',
        url: baseUrl,
        logo: `${baseUrl}/icon.png`,
        image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80&w=1200',
        description:
          'Premier authentic yoga studio led by Master Sangu (M.Sc. Yoga) offering classical Hatha Yoga, Pranayama, Meditation, and structured sadhana challenges in Karnataka and online across India.',
        telephone: '+918951346405',
        email: 'yogawithsangu@gmail.com',
        priceRange: '₹2,500 - ₹12,000',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bengaluru',
          addressRegion: 'Karnataka',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: '12.9716',
          longitude: '77.5946',
        },
        founder: {
          '@type': 'Person',
          '@id': `${baseUrl}/#instructor`,
          name: 'Master Sangu',
          jobTitle: 'Lead Yoga Master & Founder',
          honorificPrefix: 'Master',
          hasCredential: {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'degree',
            name: 'Master of Science in Yoga (M.Sc. Yoga)',
          },
          knowsAbout: [
            'Classical Hatha Yoga',
            'Pranayama & Vital Breathwork',
            'Yogic Alignment & Anatomy',
            'Meditation & Yoga Nidra',
          ],
          description:
            'Master Sangu holds an M.Sc. in Yoga with over 10 years of international teaching experience, including extensive masterclass instruction in Vietnam.',
        },
        sameAs: [
          'https://instagram.com/rbsyogastudio',
          'https://facebook.com/rbsyogastudio',
          'https://youtube.com/@rbsyogastudio',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        url: baseUrl,
        name: 'RBS Yoga Studio',
        publisher: {
          '@id': `${baseUrl}/#organization`,
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${baseUrl}/programs?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}/#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Who teaches the yoga classes at RBS Yoga Studio?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'All sessions, live virtual transmissions, and curricular practices are personally led by Master Sangu, who holds an M.Sc. in Yoga with over 10 years of dedicated teaching legacy across India and Vietnam.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is the schedule for regular weekday classes?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'RBS Yoga Studio runs disciplined 5-day practice schedules from Monday to Friday. Morning batches are held at 6:00 AM – 7:00 AM and 7:15 AM – 8:15 AM IST. Evening batches are conducted at 6:00 PM – 7:00 PM and 7:15 PM – 8:15 PM IST.',
            },
          },
          {
            '@type': 'Question',
            name: 'How do online live yoga sessions work?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Live sessions are broadcast via Google Meet or Zoom. Enrolled students access the direct secure transmission link through their Student Sanctuary portal with two-way camera interaction for direct posture feedback and alignment correction by Master Sangu.',
            },
          },
          {
            '@type': 'Question',
            name: 'What if I miss a scheduled live class?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Active members receive access to our on-demand recorded practice library hosted on Cloudflare Stream, allowing you to practice missed classes or review specific pranayama and asana modules at your own pace.',
            },
          },
        ],
      },
    ],
  };
}
