import { Reveal } from '@/app/components/motion/Reveal';
import { ArrowUpRight, BriefcaseBusiness, GraduationCap, MapPin } from 'lucide-react';
import { experience, formatExperienceDate, type ExperienceItem } from '@/lib/content';
import { Badge } from '@/components/ui/badge';
import { SectionHeading } from '@/app/components/motion/SectionHeading';
import { DeductionText } from '@/app/components/motion/DeductionText';
import { EvidenceText } from '@/app/components/motion/EvidenceText';

function Period({ job }: { job: ExperienceItem }) {
  return (
    <>
      <time dateTime={job.startDate}>{formatExperienceDate(job.startDate)}</time>
      <span aria-hidden className="mx-1.5 text-primary/60">—</span>
      <span className="sr-only"> to </span>
      {job.endDate ? <time dateTime={job.endDate}>{formatExperienceDate(job.endDate)}</time> : <span>Present</span>}
    </>
  );
}

function TimelineEntry({ job, index }: { job: ExperienceItem; index: number }) {
  const Icon = job.kind !== 'Professional experience' ? GraduationCap : BriefcaseBusiness;

  return (
    <li className="relative pl-10 md:grid md:grid-cols-[10rem_minmax(0,1fr)] md:gap-16 md:pl-0">
      <div className="hidden pt-6 text-right md:block">
        <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">Chapter {String(index + 1).padStart(2, '0')}</p>
        <p className="mt-3 font-mono text-xs leading-6"><Period job={job} /></p>
        <p className="mt-1 text-xs text-muted-foreground">{job.kind}</p>
      </div>
      <span
        aria-hidden
        data-active="true"
        className="timeline-milestone absolute top-7 left-1.5 size-3 rounded-full md:left-[186px]"
      />
      <Reveal from={index % 2 ? 'right' : 'left'}>
        <article
          className="glass-panel group relative min-w-0 p-5 sm:p-7"
          aria-labelledby={`experience-${job.id}`}
        >
          <div className="mb-5 flex items-center justify-between gap-3">
            <span className="text-brand flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10"><Icon aria-hidden className="size-5" /></span>
            <span className="rounded-full bg-control/60 px-3 py-1 font-mono text-[10px] tracking-wide text-muted-foreground">{job.kind}</span>
          </div>
          <p className="mb-3 font-mono text-[11px] text-muted-foreground md:hidden"><Period job={job} /></p>
          <p className="text-brand mb-1.5 font-mono text-xs"><DeductionText effect="redact">{job.company}</DeductionText></p>
          <h3 id={`experience-${job.id}`} className="text-xl leading-snug font-semibold tracking-tight sm:text-2xl"><DeductionText>{job.role}</DeductionText></h3>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin aria-hidden className="size-3.5 shrink-0" />{job.location}</p>
          <ul className="mt-6 space-y-3">
            {job.highlights.map(highlight => (
              <li key={highlight} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                <ArrowUpRight aria-hidden className="mt-1 size-3.5 shrink-0 text-primary/70" />
                <span><EvidenceText>{highlight}</EvidenceText></span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-1.5" aria-label={`Technologies used at ${job.company}`}>
            {job.stack.map(tech => <Badge key={tech} variant="secondary" className="max-w-full font-mono text-[10px] whitespace-normal break-words">{tech}</Badge>)}
          </div>
        </article>
      </Reveal>
    </li>
  );
}

export function Experience() {
  return (
    <section id="experience" className="relative px-6 py-24 md:py-32">
      <SectionHeading eyebrow="Experience" title="Where I've worked." subtitle="Engineering products, exploring ideas, and building research tools." />
      <div className="relative mx-auto max-w-5xl">
        <div aria-hidden className="absolute top-7 bottom-7 left-[11px] w-px bg-primary/15 md:left-[191px]">
          <div className="h-full w-full bg-primary/40" />
        </div>
        <ol className="space-y-10 md:space-y-12">
          {experience.map((job, index) => <TimelineEntry key={job.id} job={job} index={index} />)}
        </ol>
      </div>
    </section>
  );
}
