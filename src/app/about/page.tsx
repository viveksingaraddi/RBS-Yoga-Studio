import type { Metadata } from 'next';
import { getBusinessSettings } from '@/lib/settings';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp';
import InstructorSection from '@/components/home/InstructorSection';
import PhilosophySection from '@/components/home/PhilosophySection';
import Link from 'next/link';
import { ArrowRight, Award, Globe, HeartHandshake } from 'lucide-react';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'About Master Sangu & Our Yogic Lineage',
  description:
    'Learn about Master Sangu (M.Sc. Yoga), his 10+ years of international teaching legacy across India and Vietnam, and the core philosophy behind RBS Yoga Studio.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Master Sangu & RBS Yoga Studio',
    description:
      'Rooted in academic rigor (M.Sc. Yoga) and international teaching excellence in Vietnam. Discover the authentic teaching philosophy of Master Sangu.',
    url: 'https://rbsyogastudio.com/about',
  },
};

export default async function AboutPage() {
  const settings = await getBusinessSettings();

  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Navbar
        businessName={settings.businessName}
        brandTagline={settings.brandTagline}
        whatsAppNumber={settings.publicWhatsAppNumber}
      />

      <main className="flex-grow pt-32 pb-24">
        {/* Header Banner */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-16 sm:mb-24">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-forest font-semibold">
              Authentic Tradition · Modern Mastery
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-forest leading-tight">
              About Master Sangu & The Shala
            </h1>
            <div className="w-16 h-[2px] bg-earth mx-auto my-3" />
            <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed font-normal">
              RBS Yoga Studio was founded on a singular conviction: that yoga is not merely physical
              gymnastics, but an art of inner stability, anatomical harmony, and lasting spiritual stillness.
            </p>
          </div>
        </div>

        {/* Instructor Presentation Section (full-bleed band) */}
        <InstructorSection
          instructorName={settings.instructorName}
          instructorBiography={settings.instructorBiography}
        />

        {/* Three Pillars of Teaching */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 my-16 sm:my-24">
          <div className="bg-sage-light/40 border border-sage-dark/40 p-8 sm:p-12 shadow-card space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs uppercase tracking-widest text-forest font-semibold">
                Core Foundations
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-forest">
                The Three Pillars of Our Teaching
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-ivory border border-sage-dark/30 p-6 space-y-3">
                <div className="w-10 h-10 rounded-full bg-forest/10 flex items-center justify-center text-forest">
                  <Award className="w-5 h-5 text-forest" />
                </div>
                <h3 className="font-serif text-xl text-forest">Academic Rigor & Anatomy</h3>
                <p className="text-xs text-charcoal/75 leading-relaxed">
                  Holding an M.Sc. in Yoga, Master Sangu incorporates precise anatomical knowledge,
                  safe posture alignments, and therapeutic progressions for every body type.
                </p>
              </div>

              <div className="bg-ivory border border-sage-dark/30 p-6 space-y-3">
                <div className="w-10 h-10 rounded-full bg-forest/10 flex items-center justify-center text-forest">
                  <Globe className="w-5 h-5 text-forest" />
                </div>
                <h3 className="font-serif text-xl text-forest">International Pedagogy</h3>
                <p className="text-xs text-charcoal/75 leading-relaxed">
                  Refined through years of leading international practitioners across Vietnam, our classes
                  blend ancient Indian tradition with globally tested teaching clarity.
                </p>
              </div>

              <div className="bg-ivory border border-sage-dark/30 p-6 space-y-3">
                <div className="w-10 h-10 rounded-full bg-forest/10 flex items-center justify-center text-forest">
                  <HeartHandshake className="w-5 h-5 text-forest" />
                </div>
                <h3 className="font-serif text-xl text-forest">Compassionate Mentorship</h3>
                <p className="text-xs text-charcoal/75 leading-relaxed">
                  Every practitioner is guided with personal attention, direct camera alignment in virtual sessions,
                  and structured progress tracking from beginner foundations to mastery.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Philosophy Section (full-bleed band) */}
        <PhilosophySection />

        {/* CTA Banner */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 mt-16 sm:mt-24">
          <div className="bg-forest text-ivory p-8 sm:p-12 text-center space-y-6 shadow-elevated">
            <span className="text-xs uppercase tracking-[0.25em] text-earth-light font-semibold">
              Begin Your Practice Today
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-ivory max-w-xl mx-auto">
              Step into the Sanctuary with Master Sangu
            </h2>
            <p className="text-xs sm:text-sm text-ivory/80 max-w-lg mx-auto">
              Join our regular Monday-to-Friday live batches or start a structured 21-Day transformation challenge.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/schedule"
                className="bg-earth text-forest px-8 py-3.5 text-xs uppercase tracking-widest font-semibold hover:bg-earth-light transition-all flex items-center space-x-2"
              >
                <span>View Timetable</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/memberships"
                className="border border-ivory/40 text-ivory px-8 py-3.5 text-xs uppercase tracking-widest font-semibold hover:bg-ivory hover:text-forest transition-all"
              >
                <span>Explore Passes</span>
              </Link>
            </div>
          </div>
        </div>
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
      />
      <FloatingWhatsApp
        whatsAppNumber={settings.publicWhatsAppNumber}
      />
    </div>
  );
}
