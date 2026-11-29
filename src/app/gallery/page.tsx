import type { Metadata } from 'next';
import { getBusinessSettings } from '@/lib/settings';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp';
import GallerySection from '@/components/home/GallerySection';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Studio & Practice Visual Gallery',
  description:
    'Explore moments of mindful movement, posture alignment, and tranquil shala atmosphere at RBS Yoga Studio.',
  alternates: {
    canonical: '/gallery',
  },
  openGraph: {
    title: 'Visual Sanctuary Gallery | RBS Yoga Studio',
    description:
      'Glimpse into the tranquil environment, posture alignment, and mindful discipline fostered daily under Master Sangu.',
    url: 'https://rbsyogastudio.com/gallery',
  },
};

export default async function GalleryPage() {
  const settings = await getBusinessSettings();

  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Navbar
        businessName={settings.businessName}
        brandTagline={settings.brandTagline}
        whatsAppNumber={settings.publicWhatsAppNumber}
      />

      <main className="flex-grow pt-32 pb-24">
        {/* Page title — GallerySection below carries the single intro block */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-8 sm:mb-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-forest leading-tight">
              Studio & Practice Gallery
            </h1>
          </div>
        </div>

        {/* Full-bleed gallery band */}
        <GallerySection businessName={settings.businessName} />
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
