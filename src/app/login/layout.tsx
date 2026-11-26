import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign In | Student & Instructor Portal',
  description: 'Log in to your RBS Yoga Studio sanctuary to access class bookings, live sessions, and recorded video teachings.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
