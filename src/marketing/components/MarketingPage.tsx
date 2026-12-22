import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export default function MarketingPage({
  children,
  className,
  fillHeight = true,
}: {
  children: ReactNode;
  className?: string;
  fillHeight?: boolean;
}) {
  return (
    <div
      className={cn(
        fillHeight && 'min-h-screen',
        'bg-white text-[#0c1222] antialiased',
        className,
      )}
    >
      {/*
        The marketing pages had no <main> landmark and no skip link (L8), so a
        keyboard or screen-reader user met the full navbar, the mega menu and
        the announcement bar on every page before the content. The navbar
        renders its own <header>/<nav>, and this is where everything else on
        the page lives, so the landmark belongs here.
      */}
      <main id="main-content">{children}</main>
    </div>
  );
}
