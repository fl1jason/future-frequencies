// Core artist details used across the site.
// Source: rebrand/ (brand guidelines, one-sheet, bios). Update here, not in components.

export const site = {
  name: 'Ess',
  descriptor: 'The Sound Man',
  fullName: 'Ess — The Sound Man',
  brandLine: 'Deep sound. Real connection.',
  positioning:
    'Organic house through his own powerful sound system, built for music lovers who love to lose themselves in the dance and feel the music.',
  // TODO(client): the brand guidelines list yes.ess1989@gmail.com; the one-sheet lists this address. Confirm which.
  email: 'Ess.thesoundman@gmail.com',
  // Final domain to be set up after the rebuild (press materials reference essthesoundman.com).
  url: 'https://www.essthesoundman.com',
  location: 'West London, UK',
};

export interface SocialLink {
  label: string;
  href: string;
}

export const socials: SocialLink[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/ess.thesoundman/' },
  { label: 'SoundCloud', href: 'https://on.soundcloud.com/zgz20iGpxN4oTurQaX' },
  { label: 'YouTube', href: 'https://www.youtube.com/@ess.thesoundman' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@ess.thesoundman' },
  { label: 'Facebook', href: 'https://www.facebook.com/Essthesoundman/' },
];

export const navLinks = [
  { label: 'Listen Live', href: '/listen' },
  { label: 'Mixes', href: '/mixes' },
  { label: 'Events', href: '/events' },
  { label: 'Journal', href: '/journal' },
  { label: 'About', href: '/about' },
  { label: 'Bookings', href: '/bookings' },
];

export const shortBio =
  'Ess — The Sound Man is a West London DJ rooted in sound system culture, bringing melodic and organic house music to the dancefloor through a powerful, bass-heavy sound. Playing on his own sound system, he creates space for energetic dancers to immerse themselves in the music, lose themselves in the rhythm and find that rare state of complete flow. An underground purist with an ear for new and unheard music, Ess believes the dancefloor is a temple — a place where music, movement and spirituality meet.';
