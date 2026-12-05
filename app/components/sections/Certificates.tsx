import { SectionHeading } from '@/app/components/motion/SectionHeading';
import { CertificateCollection } from './certificates/CertificateCollection';
import './certificates/certificates.css';

export function Certificates() {
  return (
    <section id="certificates" className="relative px-4 py-24 sm:px-6 md:py-32" aria-label="Certificates">
      <SectionHeading eyebrow="Certificates" title="The proof behind the practice."
        subtitle="A little curiosity. A lot of learning. Explore the documents along the way." />
      <CertificateCollection />
    </section>
  );
}
