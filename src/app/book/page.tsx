import { redirect } from 'next/navigation';

/** Single lead path: Contact (+ Calendly from CTAs). /book stays as a redirect for old links. */
export default function BookPage() {
  redirect('/contact');
}
