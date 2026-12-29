/**
 * Side projects (Lawrence's own repos).
 * Facts here come only from each repo's shipped code. Each bullet was re-checked against
 * the current main branch before publishing; anything not in the shipped code is cut.
 * - `live` is set only for URLs that returned HTTP 200 when checked.
 * - No code links: never link a private repo.
 * - At most five tags per card, leading with skills from the brief.
 */
export type PersonalProject = {
  id: string
  name: string
  kind: string
  hook?: string
  oneLiner: string
  highlights: string[]
  stack: string[]
  live?: string
  featured?: boolean
}

/** Home-page previews. Files live in public/shots/{id}-desktop.webp and {id}-phone.webp. */
export type ProjectShot = {
  desktopSrc: string
  phoneSrc: string
  phoneWidth: number
  phoneHeight: number
  alt: string
}

const SHOT_IDS = new Set([
  'rampnest',
  'pacing-for-the-cure',
  'temp-tattoos',
  'sleepysquid-ai',
  'sleepysquid-drones',
  'spaces-listener',
  'doing-life-with-you',
  'sleepysquid',
])

export function projectShot(p: PersonalProject): ProjectShot | null {
  if (!SHOT_IDS.has(p.id)) return null
  return {
    desktopSrc: `./shots/${p.id}-desktop.webp`,
    phoneSrc: `./shots/${p.id}-phone.webp`,
    phoneWidth: 780,
    phoneHeight: 976,
    alt: `${p.name} home page`,
  }
}

export const sideProjectsIntro = 'Products I build on my own time. Most of the code is private; live sites are linked.'

export const personalProjects: PersonalProject[] = [
  {
    id: 'rampnest',
    name: 'Rampnest',
    kind: 'Full-stack SaaS · car hauling',
    hook: 'Know what every load is worth before you take it.',
    oneLiner:
      'A dispatch and load tool for car haulers. They find and manage loads: paste a load, see the profit on each truck, and keep the trip, driver pay, and who still owes them.',
    // Checked against lawmbass/rampnest main (2f2498c) on Nov 13, 2026:
    // - README and pages/index.js: paste a load, profit per truck, take/counter/pass, trip profit, driver pay, who owes them
    // - https://rampnest.com returned HTTP 200. The app does not search a load board or book a car.
    // - migrations/029 drops the freight-board and AI-call tables.
    // - migrations/033 drops inspections and shipper texts. Stripe plans live in lib/plans.ts; Mapbox draws the trip.
    highlights: [
      'A hauler pastes a load and sees the profit on each truck, a take, counter, or pass verdict, and the price to counter at.',
      'It keeps count of what each trip made, what each driver is owed, and who still owes them.',
      'Billing on Stripe. Mapbox supplies the road miles, the stop order, and the trip map.',
      'Invite-only driver accounts. Each dispatcher sees only their own loads, enforced with row-level security.',
    ],
    stack: ['Next.js', 'React', 'Supabase/PostgreSQL', 'Stripe', 'Vitest'],
    live: 'https://rampnest.com',
    featured: true,
  },
  {
    id: 'pacing-for-the-cure',
    name: 'Pacing for the Cure',
    kind: 'Nonprofit site rebuild · fundraising',
    oneLiner:
      'A rebuild of the website for Pacing for the Cure, a harness-racing charity that helps people living with multiple sclerosis (MS), ALS, cerebral palsy, Parkinson\'s disease and rheumatoid arthritis get scooters, wheelchairs, lift chairs, and help with treatment copays. The old WordPress site moved to Next.js with its posts and URLs kept.',
    // Checked against lawmbass/pacing-for-the-cure main (3d5421b) on Oct 29, 2026:
    // - content/funds.ts: three active funds; lib/donate/designation-search.ts + components/form/DesignationCombobox.tsx
    // - app/api/donate + lib/donate/checkout.ts: Stripe Checkout, test mode unless DONATIONS_LIVE (unset)
    // - lib/donate/receipt.ts + content/sponsorships.ts: fair market value and deductible amount; receipts via Resend
    // - app/admin/*, lib/admin/*: magic-link sign-in, admin/viewer roles; lib/crypto.ts: AES-256-GCM application fields
    // Live at https://pacingforthecure.org as of Dec 7, 2026. Donations stay in Stripe test mode unless DONATIONS_LIVE is set.
    highlights: [
      'Donations to three funds through Stripe Checkout, with a searchable fund picker.',
      'Sponsorship packages with emailed receipts that state the fair market value of the benefits and the tax-deductible amount.',
      'Admin dashboard with magic-link sign-in and admin/viewer roles for gifts, sponsors, and aid applications; sensitive application fields are encrypted with AES-256-GCM.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Supabase/PostgreSQL', 'Stripe'],
    live: 'https://pacingforthecure.org',
  },
  {
    id: 'temp-tattoos',
    name: 'InkedSquid',
    kind: 'Custom temporary tattoo shop',
    oneLiner:
      'Custom temporary tattoos for bachelorette parties, weddings, and events.',
    // https://inkedsquid.com returned HTTP 200. Rechecked Dec 7, 2026: the public shop is open.
    // Shoppers start an order (12-Pack $59, 24-Pack $99, or an event kit $399), describe an idea or pick a design
    // (including in the customer studio), and approve it at Stripe Checkout.
    // A separate private fulfillment studio stays owner-only at /admin/studio.
    // Migrated from Convex and Clerk to Supabase (Postgres with row-level security, Auth, and Storage).
    highlights: [
      'Shoppers start an order on the public shop: a 12-Pack is $59, a 24-Pack is $99, or an event kit is $399. They describe an idea or pick a design, including in the customer studio, and approve it at Stripe Checkout.',
      'A separate private fulfillment studio stays owner-only at /admin/studio. The app was migrated from Convex and Clerk to Supabase (Postgres with row-level security, Auth, and Storage).',
      'US shipping is $4.99, free on orders of $50 or more, with tracking. After checkout there is a 1-hour window to change or cancel, and customer cancels are refunded in Stripe.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Supabase/PostgreSQL', 'Stripe'],
    live: 'https://inkedsquid.com',
  },
  {
    id: 'sleepysquid-ai',
    name: 'SleepySquid AI',
    kind: 'Service site + client portal · small business',
    oneLiner:
      'Done-for-you office automation for trades, real estate agents, property managers, salons, and small nonprofits, based in Maryland and working with teams anywhere, with a client portal that reports what the automations did.',
    highlights: [
      'Automation bots post run reports to a single ingest endpoint; client keys are stored only as SHA-256 hashes.',
      'Clients sign in to one shared portal at sleepysquid.com/dashboard to see reports and export them as PDF.',
    ],
    stack: ['Next.js', 'React', 'Supabase/PostgreSQL', 'Resend'],
    live: 'https://ai.sleepysquid.com',
  },
  {
    id: 'sleepysquid-drones',
    name: 'SleepySquid Drones',
    kind: 'Full-stack web app · small business',
    oneLiner:
      'The public site and booking system for an FAA Part 107 drone business, with an admin dashboard for bookings, airspace checks, and incoming mission listings.',
    highlights: [
      'Booking form and admin tools use Google Places address search; admins check airspace for a job location.',
      'A companion Node bot reads DroneBase/Zeitview mission emails, applies admin-set rules, and logs every listing to the dashboard.',
      'Role-based access from one permission map in Next.js middleware; reCAPTCHA, rate limits, and a Content Security Policy.',
    ],
    stack: ['Next.js', 'Supabase/PostgreSQL', 'NextAuth', 'Google Maps Platform', 'Puppeteer'],
    live: 'https://drones.sleepysquid.com',
  },
  {
    id: 'spaces-listener',
    name: 'Spaces Listener',
    kind: 'Private tool · audio capture and clips',
    oneLiner:
      'A private tool that watches X accounts I follow, records their live Spaces, and cuts each person’s speaking turns into short clip videos I can review.',
    // Checked against lawmbass/spaces-listener main (e7769c7) on Dec 1, 2026:
    // - worker/src: discovery, ffmpeg recording of the guest audio stream, trim, retention.ts (MAX_RETENTION_DAYS = 30)
    // - worker/voice/diarize.py: local speaker matching (resemblyzer, CPU only, no paid API)
    // - app/(private): Supabase sign-in, creators, recordings; migrations grant the browser no access to voice data
    // https://spaces.sleepysquid.com returned HTTP 200. The app is sign-in only; no code link.
    highlights: [
      'A Node worker finds live Spaces for the accounts I follow, records the audio with ffmpeg, and trims clips.',
      'Speaker matching runs locally in Python on a CPU, with no paid API, and turns each person’s turns into clips.',
      'A Next.js app behind sign-in lists recordings and clips. Row-level security keeps each user’s data private, and recordings are deleted after at most 30 days.',
      'Each clip can include a video, a transcript, and a link back to the Space. I can trim clips in the app, and a share sheet prepares a quote and the clip video for X; I press Post in X myself.',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase/PostgreSQL', 'Node.js', 'Python'],
    live: 'https://spaces.sleepysquid.com',
  },
  {
    id: 'doing-life-with-you',
    name: 'Doing Life With You',
    kind: 'Personal story site',
    oneLiner:
      'A personal story site. The travel page is a globe you can drag, zoom, and tap, and the home page plays a globe that only animates.',
    // https://doinglifewithyou.com and /travel returned HTTP 200 on Dec 8, 2026.
    // Next.js on Vercel. The travel page says "Drag to turn the globe" and lists places with posts and videos.
    highlights: [
      'The travel globe is a d3-geo orthographic projection: drag to rotate it, zoom, tap a place to open a bottom sheet, and follow an animated plane flying between destinations.',
      'The home page shows an animation-only globe.',
    ],
    stack: ['Next.js', 'TypeScript', 'd3-geo', 'Vercel'],
    live: 'https://doinglifewithyou.com',
  },
  {
    id: 'sleepysquid',
    name: 'SleepySquid',
    kind: 'Company site · shared sign-in',
    oneLiner:
      'The hub for SleepySquid’s software, drone, and AI automation services, with one sign-in and one client portal across every SleepySquid site.',
    highlights: [
      'Single sign-on across subdomains with a shared NextAuth session (Google or emailed sign-in link).',
      'Contact form delivers through Resend from a dedicated sending domain.',
    ],
    stack: ['Next.js', 'React', 'NextAuth', 'Resend', 'Vercel'],
    live: 'https://sleepysquid.com',
  },
]
