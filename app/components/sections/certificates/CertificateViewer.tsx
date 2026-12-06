'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Dialog } from 'radix-ui';
import { ArrowUpRight, Download, FileText, X } from 'lucide-react';
import { certificateImage, certificatePdfUrl, type Certificate } from '@/lib/certificates';
import { createCertificateTransition } from '@/lib/certificate-transition.mjs';
import { DeductionText } from '@/app/components/motion/DeductionText';
import { EvidenceText } from '@/app/components/motion/EvidenceText';

const noteTerms = ['Eyob Hailu Kebede', 'Eyob Hailu', 'Senior Full Stack Developer', 'passing grade', 'Program Completion', 'interfaces', 'API integration'];

export default function CertificateViewer({ certificate, source, onClose }: { certificate: Certificate; source: HTMLElement; onClose: () => void }) {
  const [pdf, setPdf] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [modal, setModal] = useState<HTMLDivElement | null>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLImageElement>(null);
  const flight = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const transition = useRef<ReturnType<typeof createCertificateTransition> | null>(null);
  const url = certificatePdfUrl(certificate);

  useLayoutEffect(() => {
    if (!modal || !overlay.current || !preview.current || !flight.current) return;
    const motion = createCertificateTransition({
      modal, overlay: overlay.current, preview: preview.current, flight: flight.current, launcher: source,
      onReady: () => setRevealed(true), onExit: onClose,
    });
    transition.current = motion;
    return () => { motion.dispose(); transition.current = null; };
  }, [modal, source, onClose]);

  const close = () => { if (transition.current) transition.current.close(); else onClose(); };
  const reveal = (text: string, effect: 'decode' | 'redact' = 'decode') => revealed ? <DeductionText effect={effect}>{text}</DeductionText> : text;

  return (
    <Dialog.Root open onOpenChange={open => { if (!open) close(); }}>
      <Dialog.Portal>
        <Dialog.Overlay ref={overlay} className="certificate-modal-overlay" data-certificate-phase="opening" />
        <Dialog.Content ref={setModal} className="certificate-modal" data-certificate-phase="opening"
          onOpenAutoFocus={event => { event.preventDefault(); closeButton.current?.focus({ preventScroll: true }); }}
          onCloseAutoFocus={event => event.preventDefault()}>
          <div className="certificate-modal-header">
            <div className="certificate-modal-heading min-w-0">
              <p className="mb-1 font-mono text-[10px] tracking-widest text-primary uppercase">{certificate.category} / {certificate.kind}</p>
              <Dialog.Title className="text-lg font-semibold leading-snug sm:text-2xl">{reveal(certificate.title)}</Dialog.Title>
            </div>
            <Dialog.Close ref={closeButton} className="certificate-icon-button shrink-0" aria-label="Close certificate"><X aria-hidden className="size-5" /></Dialog.Close>
          </div>
          <div className="certificate-modal-body">
            <div className="certificate-document">
              <div className="certificate-preview" aria-hidden={pdf || undefined} style={{ backgroundImage: `url("${certificateImage(certificate)}")` }}>
                <Image ref={preview} src={certificateImage(certificate, 'preview')} alt={`${certificate.title}, awarded to Eyob Hailu`} fill unoptimized loading="eager" sizes="(min-width: 1024px) 720px, 95vw" className="object-contain" />
              </div>
              {pdf && <iframe src={`${url}#view=FitH`} title={`${certificate.title} original PDF`} className="certificate-pdf h-full w-full border-0 bg-white" />}
            </div>
            <div className="certificate-details">
              <p className="certificate-notes-heading">Document notes / {certificate.topic}</p>
              <dl className="space-y-5 text-sm">
                <div><dt className="certificate-detail-label">Issued by</dt><dd className="mt-1.5 font-medium">{reveal(certificate.issuer)}</dd></div>
                <div><dt className="certificate-detail-label">{certificate.category === 'Work' ? 'Work period' : 'Awarded'}</dt><dd className="mt-1.5">{reveal(certificate.date, 'redact')}</dd></div>
                {certificate.credentialId && <div><dt className="certificate-detail-label">Certificate ID</dt><dd className="mt-1.5 break-all font-mono text-xs">{reveal(certificate.credentialId, 'redact')}</dd></div>}
              </dl>
              <Dialog.Description className="mt-6 text-sm leading-relaxed text-muted-foreground">{revealed ? <EvidenceText terms={noteTerms}>{certificate.description}</EvidenceText> : certificate.description}</Dialog.Description>
              <div className="mt-7 flex flex-col gap-2.5">
                <button className="certificate-action certificate-action-primary" type="button" disabled={!revealed} aria-pressed={pdf} onClick={() => setPdf(value => !value)}><FileText aria-hidden className="size-4" />{pdf ? 'Show preview' : 'Read full PDF'}</button>
                <a className="certificate-action" href={url} target="_blank" rel="noopener noreferrer">View original PDF <ArrowUpRight aria-hidden className="size-4" /></a>
                <a className="certificate-action" href={url} download={`${certificate.id}.pdf`}>Download <Download aria-hidden className="size-4" /></a>
                {certificate.verificationUrl && <a className="certificate-action" href={certificate.verificationUrl} target="_blank" rel="noopener noreferrer">Verify with {certificate.issuer}<ArrowUpRight aria-hidden className="size-4" /></a>}
              </div>
              {pdf && <p className="mt-4 text-xs leading-relaxed text-muted-foreground">If your browser cannot display the PDF, use View original PDF or Download.</p>}
            </div>
          </div>
        </Dialog.Content>
        <div ref={flight} className="certificate-flight" aria-hidden="true" />
      </Dialog.Portal>
    </Dialog.Root>
  );
}
