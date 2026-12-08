import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';

/** Nothing here yet: an icon, a title, one line on how to start, and the one action that does. */
export function EmptyState({ icon: Icon, title, text, href = '/', action = 'Search homes' }: { icon: LucideIcon; title: string; text: string; href?: string; action?: string }) {
  return (
    <section className="k-empty">
      <span className="k-empty-icon"><Icon size={24} aria-hidden /></span>
      <strong>{title}</strong>
      <p>{text}</p>
      <Link href={href} className="k-btn">{action}</Link>
    </section>
  );
}
