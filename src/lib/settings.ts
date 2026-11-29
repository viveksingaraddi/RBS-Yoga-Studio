import { revalidatePath, revalidateTag, unstable_cache } from 'next/cache';
import { prisma } from './prisma';

/** Cache tag for the singleton BusinessSettings row. */
export const SETTINGS_CACHE_TAG = 'settings';

export interface StudioBusinessSettings {
  id: string;
  businessName: string;
  brandTagline: string;
  instructorName: string;
  instructorBiography: string;
  publicWhatsAppNumber: string;
  publicContactPhone: string;
  publicContactEmail: string;
  adminNotificationEmail: string;
  businessAddress: string;
  timezone: string;
  currency: string;
  instagramUrl: string | null;
  facebookUrl: string | null;
  youtubeUrl: string | null;
  websiteUrl: string | null;
  notifyOnBooking: boolean;
  notifyOnEnquiry: boolean;
  notifyOnPayment: boolean;
  notifyOnMembership: boolean;
}

const DEFAULT_SETTINGS: StudioBusinessSettings = {
  id: 'singleton',
  businessName: 'RBS Yoga Studio',
  brandTagline: 'The Art of Strength, Balance & Wellness',
  instructorName: 'Master Sangu',
  instructorBiography:
    'Master Sangu holds an M.Sc. in Yoga with over 10 years of international teaching experience, including extensive work in Vietnam. Dedicated to authentic yogic discipline, Master Sangu integrates classical posture alignment, rhythmic pranayama, and profound meditative stillness to help students cultivate enduring physical strength, mental clarity, and holistic balance.',
  publicWhatsAppNumber: '+91 89513 46405',
  publicContactPhone: '+91 89513 46405',
  publicContactEmail: 'yogawithsangu@gmail.com',
  adminNotificationEmail: 'yogawithsangu@gmail.com',
  businessAddress: 'Bengaluru, Karnataka, India',
  timezone: 'Asia/Kolkata',
  currency: 'INR',
  instagramUrl: 'https://instagram.com/rbsyogastudio',
  facebookUrl: 'https://facebook.com/rbsyogastudio',
  youtubeUrl: 'https://youtube.com/@rbsyogastudio',
  websiteUrl: 'https://rbsyogastudio.com',
  notifyOnBooking: true,
  notifyOnEnquiry: true,
  notifyOnPayment: true,
  notifyOnMembership: true,
};

/**
 * The subset of studio settings that is safe to pass from a server page into a
 * client component (used to hydrate the public Navbar/Footer on client pages).
 */
export type PublicSettings = Pick<
  StudioBusinessSettings,
  | 'businessName'
  | 'brandTagline'
  | 'instructorName'
  | 'publicWhatsAppNumber'
  | 'publicContactPhone'
  | 'publicContactEmail'
  | 'businessAddress'
  | 'timezone'
  | 'instagramUrl'
  | 'facebookUrl'
  | 'youtubeUrl'
  | 'websiteUrl'
>;

export function cleanWhatsAppNumber(phone: string): string {
  return phone.replace(/\D/g, '');
}

// In-memory cache with 60-second TTL to avoid repeated remote database queries on every render
let cachedSettings: StudioBusinessSettings | null = null;
let cacheExpiry: number = 0;

export function invalidateSettingsCache() {
  cachedSettings = null;
  cacheExpiry = 0;
  // Invalidate the framework cache too. `revalidateTag` throws if called
  // outside a request render; this must never break the write it follows.
  try { revalidateTag(SETTINGS_CACHE_TAG); } catch { /* no request context */ }
  try { revalidatePath('/', 'layout'); } catch { /* no request context */ }
}

// Framework-level cached fetch, tagged so invalidateSettingsCache() can purge
// it via revalidateTag; combined with the in-memory fast path below.
const fetchSettingsRow = unstable_cache(
  async () => prisma.businessSettings.findUnique({ where: { id: 'singleton' } }),
  ['business-settings-row'],
  { tags: [SETTINGS_CACHE_TAG], revalidate: 60 }
);

export async function getBusinessSettings(): Promise<StudioBusinessSettings> {
  const now = Date.now();
  if (cachedSettings && now < cacheExpiry) {
    return cachedSettings;
  }

  try {
    const settings = await fetchSettingsRow();

    if (!settings) {
      cachedSettings = DEFAULT_SETTINGS;
      cacheExpiry = now + 60_000;
      return DEFAULT_SETTINGS;
    }

    const resolved: StudioBusinessSettings = {
      id: settings.id,
      businessName: settings.businessName || DEFAULT_SETTINGS.businessName,
      brandTagline: settings.brandTagline || settings.tagline || DEFAULT_SETTINGS.brandTagline,
      instructorName: settings.instructorName || settings.leadInstructor || DEFAULT_SETTINGS.instructorName,
      instructorBiography: settings.instructorBiography || settings.instructorBio || DEFAULT_SETTINGS.instructorBiography,
      publicWhatsAppNumber: settings.publicWhatsAppNumber || settings.whatsappNumber || DEFAULT_SETTINGS.publicWhatsAppNumber,
      publicContactPhone: settings.publicContactPhone || settings.contactPhone || DEFAULT_SETTINGS.publicContactPhone,
      publicContactEmail: settings.publicContactEmail || settings.contactEmail || DEFAULT_SETTINGS.publicContactEmail,
      adminNotificationEmail: settings.adminNotificationEmail || DEFAULT_SETTINGS.adminNotificationEmail,
      businessAddress: settings.businessAddress || settings.address || DEFAULT_SETTINGS.businessAddress,
      timezone: settings.timezone || DEFAULT_SETTINGS.timezone,
      currency: settings.currency || DEFAULT_SETTINGS.currency,
      instagramUrl: settings.instagramUrl ?? DEFAULT_SETTINGS.instagramUrl,
      facebookUrl: settings.facebookUrl ?? DEFAULT_SETTINGS.facebookUrl,
      youtubeUrl: settings.youtubeUrl ?? DEFAULT_SETTINGS.youtubeUrl,
      websiteUrl: settings.websiteUrl ?? DEFAULT_SETTINGS.websiteUrl,
      notifyOnBooking: settings.notifyOnBooking ?? true,
      notifyOnEnquiry: settings.notifyOnEnquiry ?? true,
      notifyOnPayment: settings.notifyOnPayment ?? true,
      notifyOnMembership: settings.notifyOnMembership ?? true,
    };

    cachedSettings = resolved;
    cacheExpiry = now + 60_000;
    return resolved;
  } catch (error) {
    console.error('Error fetching business settings, using defaults:', error);
    return cachedSettings || DEFAULT_SETTINGS;
  }
}
