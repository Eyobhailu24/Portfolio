import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profile } from '@/lib/content';

export function SocialRail() {
  return (
    <nav aria-label="Social profiles" className="fixed top-1/2 left-6 z-30 hidden -translate-y-1/2 flex-col items-center gap-5 xl:flex 2xl:left-10">
      <span aria-hidden className="h-16 w-px bg-border" />
      {[{ name: 'GitHub', href: profile.github, icon: FaGithub }, { name: 'LinkedIn', href: profile.linkedin, icon: FaLinkedin }].map(({ name, href, icon: Icon }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name} className="rounded-full p-2 text-muted-foreground transition-[color,transform] duration-200 hover:text-primary motion-safe:hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"><Icon className="size-4" /></a>
      ))}
      <span aria-hidden className="h-16 w-px bg-border" />
    </nav>
  );
}
