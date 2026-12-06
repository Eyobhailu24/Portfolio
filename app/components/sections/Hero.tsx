import {
  ArrowDown,
  ArrowUpRight,
  Download,
  MapPin,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profile } from '@/lib/content';
import { Button } from '@/components/ui/button';
import { DeductionText } from '@/app/components/motion/DeductionText';

function PersonalFile() {
  return (
    <div className="hero-arrival hero-arrival-card relative min-w-0 lg:pl-4">
      <div className="hero-case">
        <div className="case-topline">
          <div>
            <span className="block text-primary">
              Personal archive
            </span>
            <span className="mt-2 block">
              Document EH—001 / Profile
            </span>
          </div>
          <svg
            className="case-seal"
            viewBox="0 0 80 80"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="40"
              cy="40"
              r="36"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <circle
              cx="40"
              cy="40"
              r="30"
              stroke="currentColor"
              strokeWidth=".6"
            />
            <path
              d="M24 26h32v28H24zM19 40h42M40 19v42"
              stroke="currentColor"
              strokeWidth=".5"
            />
            <text
              x="40"
              y="45"
              textAnchor="middle"
              fill="currentColor"
              fontFamily="Georgia,serif"
              fontSize="20"
            >
              EH
            </text>
          </svg>
        </div>
        <p className="case-file-title">
          The developer dossier.
        </p>
        <p className="case-caption mt-2">
          Ideas, systems & the person connecting them.
        </p>
        <dl className="case-fields">
          <div>
            <dt>Subject</dt>
            <dd className="font-medium">{profile.name}</dd>
          </div>
          <div>
            <dt>Focus</dt>
            <dd>
              <DeductionText effect="redact">
                Full-stack engineering
              </DeductionText>
            </dd>
          </div>
          <div>
            <dt>Approach</dt>
            <dd>
              <DeductionText annotate>
                Thoughtful interfaces.
              </DeductionText>
              <br />
              Reliable systems.
            </dd>
          </div>
          <div>
            <dt>Toolkit</dt>
            <dd className="font-mono text-primary">
              React / Next.js / Node.js / Python
            </dd>
          </div>
        </dl>
        <div className="case-footer">
          <span className="case-stamp">
            Built with intent
          </span>
          <span className="case-signature">Eyob Hailu</span>
        </div>
        <div className="case-redactions" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
      <p className="hero-case-note">
        Fig. 01 — From the first pixel to the final
        endpoint.
      </p>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="Home"
      aria-labelledby="hero-heading"
      className="hero-dossier relative overflow-hidden px-6"
    >
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-14 pt-12 pb-14 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pt-20 lg:pb-20">
        <div className="hero-arrival min-w-0">
          <p className="hero-eyebrow">
            Portfolio / A study in building things
          </p>
          <h1
            id="hero-heading"
            tabIndex={-1}
            className="hero-name outline-none"
          >
            <span>Eyob</span>
            <span className="surname">
              Hailu
              <span className="text-foreground">.</span>
            </span>
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-summary">
            I connect ideas, interfaces, and systems.
            <br />
            Then turn them into{' '}
            <DeductionText effect="redact" annotate>
              something that works.
            </DeductionText>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="#projects">
                Explore my work{' '}
                <ArrowUpRight
                  aria-hidden
                  className="size-4"
                />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={profile.resumeUrl} download>
                Resume{' '}
                <Download aria-hidden className="size-4" />
              </a>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
            <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <MapPin
                aria-hidden
                className="size-3.5 shrink-0"
              />
              {profile.location}
            </p>
            <div className="flex items-center gap-4 border-l border-border pl-5 xl:hidden">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-sm text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <FaGithub className="size-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-sm text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <FaLinkedin className="size-4" />
              </a>
            </div>
          </div>
        </div>
        <PersonalFile />
      </div>
      <div className="hero-bottomline mx-auto flex max-w-5xl items-center justify-between gap-4 py-5 font-mono text-[9px] tracking-[0.12em] text-muted-foreground uppercase sm:text-[10px]">
        <span>
          01 / The profile{' '}
          <span className="mx-3 hidden opacity-40 sm:inline">
            ————————
          </span>
          <span className="hidden sm:inline">
            More to uncover below
          </span>
        </span>
        <a
          href="#about"
          className="flex shrink-0 items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          Follow the thread{' '}
          <ArrowDown aria-hidden className="size-3" />
        </a>
      </div>
    </section>
  );
}
