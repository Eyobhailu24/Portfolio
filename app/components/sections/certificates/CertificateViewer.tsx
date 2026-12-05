'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Dialog } from 'radix-ui';
import { ArrowUpRight, Download, FileText, X } from 'lucide-react';
import { certificateImage, certificatePdfUrl, type Certificate } from '@/lib/certificates';

export default function CertificateViewer({ certificate, onClose }: { certificate: Certificate; onClose: () => void }) {
  const [pdf, setPdf] = useState(false);
  const url = certificatePdfUrl(certificate);
  return (
    <Dialog.Root open onOpenChange={open => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="certificate-modal-overlay" />
        <Dialog.Content className="certificate-modal" onCloseAutoFocus={event => event.preventDefault()}>
          <div className="certificate-modal-header">
            <div className="min-w-0">
              <p className="mb-1 font-mono text-[10px] tracking-widest text-primary uppercase">{certificate.category} / {certificate.kind}</p>
              <Dialog.Title className="text-lg font-semibold leading-snug sm:text-2xl">{certificate.title}</Dialog.Title>
            </div>
            <Dialog.Close className="certificate-icon-button shrink-0" aria-label="Close certificate"><X aria-hidden className="size-5" /></Dialog.Close>
          </div>
          <div className="certificate-modal-body">
            <div className="certificate-document">
              {pdf ? (
                <iframe src={`${url}#view=FitH`} title={`${certificate.title} original PDF`} className="h-full min-h-96 w-full border-0 bg-white" />
              ) : (
                <div className="relative h-full min-h-80 w-full">
                  <Image src={certificateImage(certificate, 'preview')} alt={`${certificate.title}, awarded to Eyob Hailu`} fill unoptimized sizes="(min-width: 1024px) 720px, 95vw" className="object-contain p-3 sm:p-6" />
                </div>
              )}
            </div>
            <div className="certificate-details">
              <dl className="space-y-5 text-sm">
                <div><dt className="certificate-detail-label">Issued by</dt><dd className="mt-1.5 font-medium">{certificate.issuer}</dd></div>
                <div><dt className="certificate-detail-label">{certificate.category === 'Work' ? 'Work period' : 'Awarded'}</dt><dd className="mt-1.5">{certificate.date}</dd></div>
                {certificate.credentialId && <div><dt className="certificate-detail-label">Certificate ID</dt><dd className="mt-1.5 break-all font-mono text-xs">{certificate.credentialId}</dd></div>}
              </dl>
              <Dialog.Description className="mt-6 text-sm leading-relaxed text-muted-foreground">{certificate.description}</Dialog.Description>
              <div className="mt-7 flex flex-col gap-2.5">
                <button className="certificate-action certificate-action-primary" type="button" aria-pressed={pdf} onClick={() => setPdf(value => !value)}><FileText aria-hidden className="size-4" />{pdf ? 'Show preview' : 'Read full PDF'}</button>
                <a className="certificate-action" href={url} target="_blank" rel="noopener noreferrer">View original PDF <ArrowUpRight aria-hidden className="size-4" /></a>
                <a className="certificate-action" href={url} download={`${certificate.id}.pdf`}>Download <Download aria-hidden className="size-4" /></a>
                {certificate.verificationUrl && <a className="certificate-action" href={certificate.verificationUrl} target="_blank" rel="noopener noreferrer">Verify with {certificate.issuer}<ArrowUpRight aria-hidden className="size-4" /></a>}
              </div>
              {pdf && <p className="mt-4 text-xs leading-relaxed text-muted-foreground">If your browser cannot display the PDF, use View original PDF or Download.</p>}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
