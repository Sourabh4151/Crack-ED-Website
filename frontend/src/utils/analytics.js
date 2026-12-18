// Analytics utility for GA4 custom events

const DEBUG_ANALYTICS = false

const JOURNEY_KEY = 'crack_ed_journey'
const VISITED_PROGRAMS_KEY = 'crack_ed_visited_programs'

/**
 * Mark that the user visited the programs/explore page.
 */
export function markProgramsPageVisited() {
  sessionStorage.setItem(VISITED_PROGRAMS_KEY, 'true')
}

/**
 * Mark that the user completed the quiz (results shown).
 */
export function markQuizCompleted() {
  sessionStorage.setItem(JOURNEY_KEY, 'quiz')
}

/**
 * Determine the journey type: "quiz" > "explore" > "direct"
 */
function getJourney() {
  if (sessionStorage.getItem(JOURNEY_KEY) === 'quiz') return 'quiz'
  if (sessionStorage.getItem(VISITED_PROGRAMS_KEY) === 'true') return 'explore'
  return 'direct'
}

/**
 * Fire the microsite_click event.
 * @param {string} programName - The name of the program clicked
 */
export function trackMicrositeClick(programName) {
  if (window.gtag) {
    window.gtag('event', 'microsite_click', {
      journey: getJourney(),
      program_name: programName,
    })
  }
}

const HOST_PROGRAM_NAMES = {
  'elevatevrm.crack-ed.com': 'Axis Bank Virtual Relationship Manager Program - Virtual Relationship Manager',
  'freechargegoldsm.crack-ed.com': 'GoldPro Career Program - Gold Loan Sales Manager',
  'axisgoldsm.crack-ed.com': 'GoldPro Career Program - Gold Loan Sales Manager',
  'yesbankso.crack-ed.com': 'Yes Bank Rise Program - Sales Officer',
  'kotakmahindraro.crack-ed.com': 'Kotak Gold Excellence Program - Gold Loan Relationship Officer',
  'bspso.crack-ed.com': 'Banking Sales Program - Business Development Executive',
  'axisquessfse.crack-ed.com': 'Samriddhi Program - Field Executive',
  'bandhanbankassistantmanager.crack-ed.com': 'Bandhan Bank Aspiring Bank Champions Programme - Assistant Manager',
  'herofinanceccm.crack-ed.com': 'Housing Finance Pragati Program - Central Credit Manager',
  'herofinanceco.crack-ed.com': 'Housing Finance Pragati Program - Collection Officer',
  'herofinancecom.crack-ed.com': 'Housing Finance Pragati Program - Credit and Operations Manager',
  'herofinancerm.crack-ed.com': 'Housing Finance Pragati Program - Relationship Manager',
  'piramal.crack-ed.com': 'Piramal ProEdge Program - Relationship Manager',
  'mahindrafinancebe.crack-ed.com': 'Mahindra Finance Prarambh Program - Business Executive (Vehicle Loan - Field Sales)',
  'kotakmahindraso.crack-ed.com': 'Talent Accelerator Program - Sales Executive',
  'adityabirlanhim.crack-ed.com': 'ABC Finishing School Program - Certified Health Insurance Manager',
  'avivads.crack-ed.com': 'Aviva Nirmaan Program - Direct Sales Executive',
  'avivaas.crack-ed.com': 'Aviva Nirmaan Program - Agency Sales Executive',
  'edtechse.crack-ed.com': 'EdTech Launchpad Program - Academic Counsellor',
  'house-of-founders.crack-ed.com': 'House of Founders Fellowship',
}

/**
 * Fire microsite_click from a header/footer URL using the hostname → program_name map.
 */
export function trackMicrositeClickFromUrl(url) {
  if (!url || typeof url !== 'string') return
  try {
    const host = new URL(url, window.location.origin).hostname.replace(/^www\./, '')
    const programName = HOST_PROGRAM_NAMES[host]
    if (programName) trackMicrositeClick(programName)
  } catch {
    // Ignore malformed URLs.
  }
}

/**
 * Fire when a user clicks through to the Channel Partner site.
 * Separate from microsite_click so partner traffic is not mixed with program clicks.
 */
export function trackChannelPartnerClick() {
  if (window.gtag) {
    window.gtag('event', 'channel_partner_click', {
      program_name: 'Channel Partner',
      page_type: getPageType(),
    })
  }
}

/**
 * Determine page_type from the current pathname.
 */
function getPageType() {
  const path = window.location.pathname
  if (path === '/') return 'home'
  if (path === '/programs') return 'programs'
  if (path === '/about') return 'about'
  if (path === '/careers') return 'careers'
  if (path === '/contact-us') return 'contact_us'
  if (path === '/influencer') return 'influencer'
  if (path === '/resources') return 'resources'
  if (path.startsWith('/resources/blog/')) return 'blog_post'
  if (path.startsWith('/careers/job/')) return 'job_detail'
  return path.replace(/^\//, '') || 'home'
}

/**
 * Fire the generate_lead event on successful enquiry form submission.
 */
export function trackGenerateLead() {
  if (window.gtag) {
    window.gtag('event', 'generate_lead', {
      page_type: getPageType(),
    })
  }
}
