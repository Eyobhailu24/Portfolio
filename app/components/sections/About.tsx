import { ArrowUpRight, Building2, Code2, Layers3, Waypoints } from 'lucide-react';
import { experience, profile } from '@/lib/content';
import { projects } from '@/lib/projects';
import { Reveal } from '@/app/components/motion/Reveal';
import { Technologies } from './Technologies';
import { DeductionText } from '@/app/components/motion/DeductionText';
import { EvidenceText } from '@/app/components/motion/EvidenceText';

const highlights = [{ value: String(projects.length), label: 'Projects in this portfolio' }, { value: String(experience.length), label: 'Teams & organizations' }];
const statIcons = [Code2, Building2];
const approach = [
  { number: '01', title: 'Start with the experience.', description: 'Clear, accessible interfaces that feel natural to use.', icon: Layers3 },
  { number: '02', title: 'Build on solid foundations.', description: 'Maintainable code, thoughtful APIs, and reliable data.', icon: Waypoints },
  { number: '03', title: 'Bring it all together.', description: 'From the first idea to a product ready for the real world.', icon: Code2 },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <Reveal className="about-file">
          <p className="text-brand mb-3 font-mono text-xs font-medium tracking-[0.2em] uppercase">File / A little background</p>
          <h2 id="about-heading" className="text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
            About <DeductionText className="text-brand" annotate>Me.</DeductionText>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base"><EvidenceText>{profile.bio}</EvidenceText></p>
          <dl className="mt-8 grid grid-cols-2 gap-5 border-t border-border pt-6">
            {highlights.map((item, index) => {
              const Icon = statIcons[index] ?? Code2;
              return (
                <div key={item.label}>
                  <dt className="flex items-center gap-2 text-[11px] text-muted-foreground"><Icon aria-hidden className="size-3.5 shrink-0 text-primary" />{item.label}</dt>
                  <dd className="mt-2 text-3xl font-semibold tracking-tight">{item.value}<span className="text-brand">.</span></dd>
                </div>
              );
            })}
          </dl>
        </Reveal>
        <Reveal className="glass-panel approach-note p-6 sm:p-7" delay={0.06}>
          <div className="mb-7 flex items-center justify-between gap-3">
            <p className="font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase">How I approach the work</p>
            <ArrowUpRight aria-hidden className="size-4 text-primary" />
          </div>
          <ol className="space-y-7">
            {approach.map(({ number, title, description, icon: Icon }) => (
              <li key={number} className="flex gap-4">
                <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/5 text-primary"><Icon className="size-4" /></span>
                <div>
                  <span className="font-mono text-[10px] text-primary">{number} /</span>
                  <h3 className="mt-1 text-sm font-medium"><DeductionText effect="redact">{title}</DeductionText></h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
      <Technologies />
    </section>
  );
}
