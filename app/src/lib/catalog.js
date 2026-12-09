// Node catalog. Skill nodes read their rules straight from /core (single source).
const files = import.meta.glob('../../../core/**/*.md', { query: '?raw', import: 'default', eager: true });
const mod = (p) => files[`../../../core/${p}.md`] || '';
export const CORE_RULES = mod('00-hiremode');

const skill = (side, cmd, label, file, icon, hint) => ({ kind: 'skill', side, cmd, label, file, icon, hint, rules: mod(`${side}/${file}`) });

export const CATALOG = {
  inputs: [
    { kind: 'text', label: 'Text', icon: 'FileText', hint: 'Paste a CV, job post, notes or a profile' },
    { kind: 'file', label: 'File', icon: 'FolderOpen', hint: 'Load a .txt, .md or .csv file' },
  ],
  seeker: [
    skill('seeker', 'start', 'Profile', '01-profile', 'UserRound', 'Career profile + readiness score'),
    skill('seeker', 'cv', 'CV Glow-up', '02-cv', 'Sparkles', 'Rewrite the CV, numbers in every line'),
    skill('seeker', 'ats', 'ATS Score', '02-cv', 'Gauge', 'CV vs job post, score + fixes'),
    skill('seeker', 'find jobs', 'Find Jobs', '03-job-search', 'Search', 'Titles, search strings, filters'),
    skill('seeker', 'match', 'Match', '03-job-search', 'Target', 'Should I apply? Score + verdict'),
    skill('seeker', 'apply', 'Apply Kit', '04-apply', 'Send', 'Cover letter, referral ask, DMs'),
    skill('seeker', 'track', 'Tracker', '05-tracker', 'ListChecks', 'Tracker rows + pipeline'),
    skill('seeker', 'prep', 'Interview Prep', '06-interview', 'MessagesSquare', 'Questions, STAR stories'),
    skill('seeker', 'salary', 'Salary', '07-salary', 'BadgeIndianRupee', 'Range, hike, negotiation'),
    skill('seeker', 'learn', 'Learning Plan', '08-learning', 'GraduationCap', 'Skill gap + roadmap'),
    skill('seeker', 'review', 'Weekly Review', '09-weekly-review', 'CalendarCheck', 'Weekly score + plan'),
  ],
  recruiter: [
    skill('recruiter', 'hire', 'Hiring Brief', '01-brief', 'ClipboardList', 'Role brief + hire-ability'),
    skill('recruiter', 'jd', 'Job Post', '02-job-post', 'Megaphone', 'A post people read to the end'),
    skill('recruiter', 'screen', 'Screen CV', '03-screen', 'ScanSearch', 'One CV vs the role'),
    skill('recruiter', 'shortlist', 'Shortlist', '03-screen', 'Trophy', 'Rank many candidates'),
    skill('recruiter', 'reach out', 'Outreach', '04-outreach', 'AtSign', 'Sourcing strings + DMs'),
    skill('recruiter', 'kit', 'Interview Kit', '05-interview-kit', 'ClipboardCheck', 'Questions + scorecard'),
    skill('recruiter', 'pipeline', 'Pipeline', '06-pipeline', 'Workflow', 'Hiring tracker + funnel'),
    skill('recruiter', 'offer', 'Offer', '07-offer', 'Handshake', 'Offer + closing plan'),
    skill('recruiter', 'reject', 'Kind Reject', '07-offer', 'HeartHandshake', 'Quick, kind rejection'),
  ],
  outputs: [
    { kind: 'output', label: 'Result', icon: 'Inbox', hint: 'Collect results, copy or save' },
  ],
};

export const ALL = [...CATALOG.inputs, ...CATALOG.seeker, ...CATALOG.recruiter, ...CATALOG.outputs];
export const findItem = (data) =>
  data.kind === 'skill' ? ALL.find((i) => i.kind === 'skill' && i.cmd === data.cmd) : ALL.find((i) => i.kind === data.kind);
