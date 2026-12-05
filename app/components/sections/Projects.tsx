import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { projects } from '@/lib/projects';
import { projectAction } from '@/lib/project-presentation';
import { SectionHeading } from '@/app/components/motion/SectionHeading';
import { ProjectGallery } from './ProjectGallery';

export function Projects() {
  const cards = projects.map(({ id, slug, title, category, description, stack, img, status, ...links }) => ({
    id, slug, title, category, description, stack, img, status, action: projectAction(links),
  }));
  return (
    <section id="projects" className="relative px-6 py-24 md:py-32">
      <SectionHeading eyebrow="Selected & ongoing work" title="Ideas, brought to life." subtitle="Platforms, research experiments, and tools made to be useful." />
      <ProjectGallery projects={cards} />
      <div className="mx-auto mt-8 max-w-5xl text-center">
        <Button asChild variant="outline" size="lg" className="rounded-full">
          <Link href="/projects" prefetch={false}>
            Browse complete project <ArrowUpRight aria-hidden className="size-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
