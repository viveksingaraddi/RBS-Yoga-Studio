import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Register | Join RBS Yoga Studio',
  description: 'Create your student practitioner account to begin your sadhana under Master Sangu.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
