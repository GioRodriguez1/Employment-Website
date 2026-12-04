import { useEffect, useState, type ReactNode } from 'react'
import { m } from 'motion/react'
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GitHubIcon, LinkedInIcon } from '@/components/shared/BrandIcons'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { personal } from '@/data/personal'
import { usePageTitle } from '@/hooks/usePageTitle'
import { cn } from '@/lib/utils'

/** "https://www.linkedin.com/in/name/" -> "linkedin.com/in/name" */
function displayUrl(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}

export default function Contact() {
  usePageTitle('Contact')
  const { email, linkedin, github } = personal.links

  return (
    <m.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-20"
    >
      <SectionHeader
        as="h1"
        eyebrow="// contact"
        title="Get in touch"
        description="I’m open to full-time roles in cybersecurity, networking, IT. Email is the best way to reach me."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {email && (
          <ContactCard
            className="sm:col-span-2"
            icon={<Mail />}
            label="Email"
            value={email}
          >
            <Button asChild>
              <a href={`mailto:${email}`}>
                <Mail /> Send an email
              </a>
            </Button>
            <CopyButton text={email} />
          </ContactCard>
        )}

        {linkedin && (
          <ContactCard
            icon={<LinkedInIcon />}
            label="LinkedIn"
            value={displayUrl(linkedin)}
          >
            <ExternalButton href={linkedin}>View profile</ExternalButton>
          </ContactCard>
        )}

        {github && (
          <ContactCard
            icon={<GitHubIcon />}
            label="GitHub"
            value={displayUrl(github)}
          >
            <ExternalButton href={github}>View profile</ExternalButton>
          </ContactCard>
        )}

        {personal.resumeUrl && (
          <ContactCard
            className="sm:col-span-2"
            icon={<FileText />}
            label="Resume"
            value="A one-page summary of my experience, projects, and skills."
          >
            <Button asChild>
              <a href={personal.resumeUrl} download>
                <Download /> Download PDF
              </a>
            </Button>
            <ExternalButton href={personal.resumeUrl}>
              View in browser
            </ExternalButton>
          </ContactCard>
        )}
      </div>
    </m.section>
  )
}

function ContactCard({
  icon,
  label,
  value,
  className,
  children,
}: {
  icon: ReactNode
  label: string
  value: string
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        'bg-background-secondary flex flex-col rounded-xl border p-6',
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <span className="bg-primary/10 text-primary grid size-10 shrink-0 place-items-center rounded-lg [&_svg]:size-5">
          {icon}
        </span>
        <div className="min-w-0">
          <h2 className="font-semibold">{label}</h2>
          <p className="text-muted-foreground text-sm break-words">{value}</p>
        </div>
      </div>
      <div className="mt-5 flex flex-1 flex-wrap items-end gap-3">
        {children}
      </div>
    </div>
  )
}

function ExternalButton({
  href,
  children,
}: {
  href: string
  children: ReactNode
}) {
  return (
    <Button variant="outline" asChild>
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children} <ExternalLink />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </Button>
  )
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])

  // Clipboard access can be blocked (e.g. insecure context); the button just
  // stays as-is then, and the address is still visible to copy by hand.
  const copy = () =>
    navigator.clipboard
      ?.writeText(text)
      .then(() => setCopied(true))
      .catch(() => {})

  return (
    <Button variant="outline" onClick={copy}>
      {copied ? <Check /> : <Copy />}
      {copied ? 'Copied' : 'Copy address'}
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email address copied to clipboard' : ''}
      </span>
    </Button>
  )
}
