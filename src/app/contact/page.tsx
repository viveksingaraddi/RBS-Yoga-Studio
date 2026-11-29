import type { Metadata } from 'next';
import { getBusinessSettings } from '@/lib/settings';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp';
import ContactSection from '@/components/home/ContactSection';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Contact & Student Enquiries',
  description:
    'Get in touch with RBS Yoga Studio. Inquire about classes, memberships, and private sadhana guidance with Master Sangu.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact & Student Enquiries | RBS Yoga Studio',
    description:
      'Connect with Master Sangu and RBS Yoga Studio via WhatsApp (+91 89513 46405) or email yogawithsangu@gmail.com.',
    url: 'https://rbsyogastudio.com/contact',
  },
};

export default async function ContactPage() {
  const settings = await getBusinessSettings();

  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Navbar
        businessName={settings.businessName}
        brandTagline={settings.brandTagline}
        whatsAppNumber={settings.publicWhatsAppNumber}
      />

      <main className="flex-grow pt-32 pb-24">
        {/* Page title — ContactSection below carries the single intro block */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-8 sm:mb-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-forest leading-tight">
              Contact & Enquiries
            </h1>
          </div>
        </div>

        {/* Full-bleed contact band */}
        <ContactSection
          businessName={settings.businessName}
          publicContactPhone={settings.publicContactPhone}
          publicWhatsAppNumber={settings.publicWhatsAppNumber}
          publicContactEmail={settings.publicContactEmail}
          businessAddress={settings.businessAddress}
          instructorName={settings.instructorName}
        />
      </main>

      <Footer
        businessName={settings.businessName}
        brandTagline={settings.brandTagline}
        contactEmail={settings.publicContactEmail}
        contactPhone={settings.publicContactPhone}
        address={settings.businessAddress}
        timezone={settings.timezone}
        instagramUrl={settings.instagramUrl}
        facebookUrl={settings.facebookUrl}
        youtubeUrl={settings.youtubeUrl}
        websiteUrl={settings.websiteUrl}
        instructorName={settings.instructorName}
      />
      <FloatingWhatsApp whatsAppNumber={settings.publicWhatsAppNumber} />
    </div>
  );
}
