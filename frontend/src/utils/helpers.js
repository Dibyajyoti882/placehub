// ─────────────────────────────────────────────
//  Dropdown option arrays
// ─────────────────────────────────────────────

export const BRANCH_OPTIONS = [
  'Computer Science',
  'Information Technology',
  'Electronics & Communication',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Chemical Engineering',
  'Biotechnology',
  'MBA',
  'MCA',
  'Other',
]

export const DOMAIN_OPTIONS = [
  'Software',
  'Data Science',
  'AI / ML',
  'Design',
  'DevOps',
  'Finance',
  'Marketing',
  'Operations',
  'Other',
]

export const LOCATION_OPTIONS = [
  'Bangalore',
  'Hyderabad',
  'Mumbai',
  'Chennai',
  'Pune',
  'Delhi NCR',
  'Remote',
  'Other',
]

export const JOB_TYPE_OPTIONS = ['Full-Time', 'Internship']

export const SORT_OPTIONS = ['Latest', 'Highest Package', 'Deadline Soon']

// ─────────────────────────────────────────────
//  Colour palette – deterministic from string
// ─────────────────────────────────────────────

const PALETTE = [
  '#06b6d4', // cyan
  '#7c3aed', // violet
  '#ec4899', // pink
  '#10b981', // green
  '#f59e0b', // amber
  '#4f46e5', // indigo
  '#ef4444', // red
  '#14b8a6', // teal
]

/**
 * Returns a consistent colour from PALETTE based on the first char of `name`.
 * Useful for generating company / user avatars.
 */
export function getColor(name = '') {
  return PALETTE[(name.charCodeAt(0) || 65) % PALETTE.length]
}

// ─────────────────────────────────────────────
//  Date formatting
// ─────────────────────────────────────────────

/**
 * Format an ISO date string to "DD MMM YYYY".
 * Returns "N/A" for falsy input.
 */
export function formatDate(d) {
  if (!d) return 'N/A'
  return new Date(d).toLocaleDateString('en-IN', {
    day:   '2-digit',
    month: 'short',
    year:  'numeric',
  })
}

/**
 * Returns how many days until a deadline.
 * Negative = expired.
 */
export function daysUntil(d) {
  if (!d) return null
  const diff = new Date(d) - Date.now()
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

// ─────────────────────────────────────────────
//  Status badge mapping
// ─────────────────────────────────────────────

const STATUS_MAP = {
  Applied:     { variant: 'cyan',   label: 'Applied'     },
  Shortlisted: { variant: 'amber',  label: 'Shortlisted' },
  Selected:    { variant: 'green',  label: 'Selected'    },
  Rejected:    { variant: 'red',    label: 'Rejected'    },
  Pending:     { variant: 'orange', label: 'Pending'     },
  Approved:    { variant: 'green',  label: 'Approved'    },
  Flagged:     { variant: 'red',    label: 'Flagged'     },
}

/**
 * Returns { variant, label } for use with the <Badge> component.
 */
export function getStatusBadge(status) {
  return STATUS_MAP[status] || { variant: 'cyan', label: status || 'Unknown' }
}

// ─────────────────────────────────────────────
//  Miscellaneous helpers
// ─────────────────────────────────────────────

/**
 * Compute profile completeness percentage for a student user object.
 */
export function profileCompleteness(user) {
  if (!user) return 0
  let score = 0
  if (user.name)          score += 25
  if (user.phone)         score += 20
  if (user.skills?.length) score += 25
  if (user.resumeUrl)     score += 30
  return score
}

/**
 * Truncate a string to `max` chars, appending "…" if trimmed.
 */
export function truncate(str = '', max = 120) {
  return str.length > max ? str.slice(0, max).trimEnd() + '…' : str
}

/**
 * Convert a comma-separated skills string to a clean array.
 */
export function parseSkills(raw = '') {
  return raw.split(',').map(s => s.trim()).filter(Boolean)
}