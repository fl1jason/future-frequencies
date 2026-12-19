# Ess — The Sound Man: Project Status

**Last updated**: 19 December 2026
**Repository**: https://github.com/fl1jason/future-frequencies (public)
**Branch**: `rebrand-ess` (pushed). `main` still holds the old "resonance" site.
**Live site**: https://www.resonanceevents.co.uk (old brand, deployed from `main` by Render)
**New domain**: to be set up after review (press materials use essthesoundman.com; `site` in `astro.config.mjs` is already set to it)

---

## Where we are

The site has been rebuilt as an artist site for **Ess — The Sound Man** on the `rebrand-ess` branch, and is **waiting for client feedback**. Nothing is merged to `main`, so the live site is unchanged.

Brand source: the client's brand pack in `rebrand/` (local only, gitignored because the one-sheet contains a private phone number). `rebrand/BRAND GUIDLINES.pdf` is the source of truth.

### Pages (13 built)

| Page | Notes |
|---|---|
| `/` | Hero (logo, brand line, MagicRings in green/purple), radio strip, next event, about teaser, mixes, latest journal, socials |
| `/listen` | Vibe25 Radio show page. On air: player (or link out). Off air: advert with countdown. No first date: "coming soon". Demo with `?radio=live`, `?radio=scheduled`, `?radio=coming-soon` |
| `/mixes` | Mixcloud embeds from `src/data/mixes.ts` (empty for now, shows SoundCloud/YouTube links) |
| `/events` | From `src/data/events.ts`: Kenilworth Fringe Festival, February 2027 (details TBC) |
| `/journal`, `/journal/<slug>` | Astro content collection in `src/content/journal/`. Six original articles at their original URLs. New article = copy `_template.md` |
| `/about` | Long bio in four sections |
| `/bookings` | Short bio, pre-filled booking email, press photo and logo downloads (`public/press/`) |

### Where to change things

- Contact, socials, nav, short bio: `src/data/site.ts`
- Radio schedule, show name, first show date, stream URL: `src/data/radio.ts`
- Events: `src/data/events.ts`
- Mixes: `src/data/mixes.ts`
- Journal articles: `src/content/journal/*.md` (images in `src/content/journal/images/`)
- Colours and type: `src/styles/tokens.css`

---

## Waiting on the client

1. **Overall feedback** on the rebrand (in progress)
2. **Email address**: guidelines say `yes.ess1989@gmail.com`, one-sheet says `Ess.thesoundman@gmail.com` (currently used)
3. **Radio show**: name (placeholder "The Sound Man Show"), start time (assumed 8pm, 2 hours, Fridays) and first show date
4. **Kenilworth Fringe**: exact date, venue, set time, ticket link
5. **About page quote** ("For me, it's never just about volume…") comes from the guidelines' example messages; Ess to approve or drop
6. **Mixcloud**: links to any recordings to add
7. **Journal**: articles kept as before, with brand names swapped to Ess; some still use a "we/our DJs" voice and AI-generated photos, which the client may want to replace

## Decisions made

- Name on the site is "Ess" (not "YES ESS")
- `LOGO.pdf` and `logo.png` are the same approved logo
- Old Autumn Series events and pages are dropped
- Newsletter form removed (it never submitted anywhere); add back when there is a mailing-list provider
- Phone number is not published on the site

## Radio stream

There is **no Vibe25 stream URL yet**. The team is taking over the Vibe25 Radio site and will build the stream. Until then `streamUrl` stays empty, and if a show is live the page links to vibe25radio.com instead of playing in-page (revisit once that site changes hands). Suggested approach when building it: AzuraCast (Icecast, AutoDJ, schedule, live DJ log-ins, recordings, now-playing API). UK online radio needs a PPL PRS licence.

## Next steps

1. Apply client feedback on `rebrand-ess`
2. Set up a review URL: a second Render service deploying `rebrand-ess` (add its host to `vite.preview.allowedHosts` in `astro.config.mjs` if needed), or merge to `main` once approved
3. Point the new domain at the site and update `render.yaml` / `allowedHosts`
4. Fill in radio, event and mix details as they arrive

## Commands

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build into dist/
```

Known build warning: the Three.js chunk is over 500 kB (pre-existing, from the hero ring animation).
