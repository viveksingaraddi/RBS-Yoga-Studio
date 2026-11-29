import { Phone, Mail, MapPin } from 'lucide-react';
import ContactForm from './ContactForm';

interface ContactSectionProps {
  businessName?: string;
  publicContactPhone?: string;
  publicWhatsAppNumber?: string;
  publicContactEmail?: string;
  businessAddress?: string;
  instructorName?: string;
}

/**
 * Contact — server component shell; only the enquiry `<form>` is a client
 * island. No GSAP. Labels are associated (`htmlFor`), no placeholder copy.
 */
export default function ContactSection({
  businessName = 'RBS Yoga Studio',
  publicContactPhone = '+91 89513 46405',
  publicWhatsAppNumber = '+91 89513 46405',
  publicContactEmail = 'contact@rbsyogastudio.com',
  businessAddress = 'Bengaluru, Karnataka, India · Online Shala worldwide',
  instructorName = 'Master Sangu',
}: ContactSectionProps) {
  const info = [
    { icon: Phone, title: 'WhatsApp & Direct Phone', value: publicContactPhone, note: 'Dedicated studio line' },
    { icon: Mail, title: 'Official Email', value: publicContactEmail, note: 'Responsive within 24 hours' },
    { icon: MapPin, title: 'Studio Location', value: businessAddress, note: 'Global virtual shala active daily' },
  ];

  return (
    <section id="contact" data-reveal="fade" className="relative border-t border-sage-dark/40 bg-sage-light py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Direct info */}
          <div className="space-y-8 lg:col-span-5" data-reveal="left">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">Begin The Dialogue</span>
              <h2 className="font-serif text-3xl font-normal leading-tight text-forest sm:text-5xl">
                Connect with {businessName}
              </h2>
              <p className="text-sm font-normal leading-relaxed text-charcoal/85">
                Whether seeking class recommendations, scheduling personal guidance with {instructorName},
                or inquiring about memberships, we welcome your journey.
              </p>
            </div>

            <div className="space-y-6 border-t border-sage-dark/50 pt-4">
              {info.map(({ icon: Icon, title, value, note }) => (
                <div key={title} className="flex items-start space-x-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-forest text-ivory">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-forest">{title}</h4>
                    <p className="text-xs font-medium text-olive-dark">{value}</p>
                    <span className="text-xs text-charcoal/85">{note}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Enquiry form */}
          <div className="lg:col-span-7" data-reveal="right">
            <div className="border border-sage-dark/50 bg-ivory p-8 shadow-card sm:p-12">
              <ContactForm instructorName={instructorName} publicWhatsAppNumber={publicWhatsAppNumber} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
