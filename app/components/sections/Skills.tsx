import {
  Code2,
  Database,
  LayoutGrid,
  Radio,
  Server,
  Smartphone,
} from 'lucide-react';
import { services } from '@/lib/content';
import { Card, CardContent } from '@/components/ui/card';
import { Reveal } from '@/app/components/motion/Reveal';
import { SectionHeading } from '@/app/components/motion/SectionHeading';
import { staggerDelay } from '@/lib/utils';
import { DeductionText } from '@/app/components/motion/DeductionText';
import { EvidenceText } from '@/app/components/motion/EvidenceText';

const icons = [Code2, Server, Smartphone, LayoutGrid, Database, Radio];

export function Skills() {
  return (
    <section id="skills" className="relative px-6 py-24 md:py-32">
      <SectionHeading
        eyebrow="Skills & Services"
        title="What I bring to the table."
        subtitle="The tools and technologies I use to build real products."
      />

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = icons[index] ?? Code2;
          return (
            <Reveal key={service.title} from={index % 3 === 0 ? 'left' : index % 3 === 2 ? 'right' : 'up'} delay={staggerDelay(index % 3)}>
              <Card className="glass-panel h-full py-6 transition-transform duration-300 motion-safe:hover:-translate-y-1">
                <CardContent className="flex flex-col gap-4">
                  <span className="text-brand flex size-10 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold"><DeductionText>{service.title}</DeductionText></h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      <EvidenceText>{service.description}</EvidenceText>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
