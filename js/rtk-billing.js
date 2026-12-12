/**
 * ASAP-NJ RTK seat billing only (public).
 * Pro plans are activated by request (email); there is no online checkout yet.
 */
window.ASAP_RTK_BILLING = {
  // Free starter (auto seat = hobby tier)
  hobby: {
    name: 'Free starter',
    priceLabel: 'Free',
    blurb: 'Try the local stream near Toms River. Fair-use daily limits.',
    minutesDay: 120,
    sessions: 1,
  },

  // Paid pro — activated by request
  proMonthly: {
    name: 'Pro monthly',
    priceLabel: '$49 / month',
    blurb: 'Workday use for survey, layout, and RTK aircraft. Same login, higher limits.',
    requestOnly: true,
    successNote: 'Email us to request Pro; we switch your existing login.',
  },

  // Optional project week
  proWeek: {
    name: 'Pro week pass',
    priceLabel: '$29 / week',
    blurb: 'Heavy project week without a monthly commitment.',
    requestOnly: true,
    successNote: 'Email us with your NTRIP username to request a 7-day Pro pass.',
  },

  // Extras (owner archive / RINEX) — not on free seats
  extraData: {
    name: 'Base data pack',
    priceLabel: 'Quoted',
    blurb: 'RINEX / archived corrections for a date range — separate from live stream.',
    requestOnly: true,
    contactOnly: true,
  },

  contactEmail: 'gary.colyer@asap-nj.com',
  setupUrl: '/rtk-setup.html',
};
