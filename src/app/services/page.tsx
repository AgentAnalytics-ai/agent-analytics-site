import { redirect } from 'next/navigation';

/** Commercial path is Offerings — keep one taxonomy for SEO. */
export default function ServicesPage() {
  redirect('/offerings');
}
