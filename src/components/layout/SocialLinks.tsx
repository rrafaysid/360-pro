import { Facebook, Instagram, Linkedin, Share2, Youtube } from 'lucide-react';
import { getActiveSocials, type SiteSocial } from '@/config/site';
import { cn } from '@/lib/cn';

const SOCIAL_LABELS: Record<keyof SiteSocial, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  x: 'X (Twitter)',
  youtube: 'YouTube',
  tiktok: 'TikTok',
};

function SocialIcon({ network }: { network: keyof SiteSocial }) {
  switch (network) {
    case 'facebook':
      return <Facebook className="h-4 w-4" aria-hidden="true" />;
    case 'instagram':
      return <Instagram className="h-4 w-4" aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4" aria-hidden="true" />;
    case 'youtube':
      return <Youtube className="h-4 w-4" aria-hidden="true" />;
    default:
      return <Share2 className="h-4 w-4" aria-hidden="true" />;
  }
}

interface SocialLinksProps {
  dark?: boolean;
  className?: string;
}

export function SocialLinks({ dark = false, className }: SocialLinksProps) {
  const socials = getActiveSocials();
  if (socials.length === 0) return null;

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {socials.map(({ key, url }) => (
        <a
          key={key}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`360 Pro on ${SOCIAL_LABELS[key]}`}
          className={cn(
            'inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-0.5',
            dark
              ? 'border-white/15 bg-white/5 text-white/80 hover:border-teal-glow/50 hover:text-teal-glow'
              : 'border-ink-navy/15 bg-paper text-ink-navy hover:border-teal-deep hover:text-teal-deep',
          )}
        >
          <SocialIcon network={key} />
        </a>
      ))}
    </div>
  );
}
