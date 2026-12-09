// Ready-made flows. Each node: [id, data, x, y]. Each link: [from, to].
const T = (id, title, text = '') => [id, { kind: 'text', title, text }];
const S = (id, cmd) => [id, { kind: 'skill', cmd }];
const O = (id, title = 'Result') => [id, { kind: 'output', title }];

const make = (name, side, emoji, blurb, rows, links) => ({
  name, side, emoji, blurb,
  build: () => ({
    nodes: rows.map(([[id, data], x, y]) => ({ id, type: 'studio', position: { x, y }, data: { ...data } })),
    edges: links.map(([s, t]) => ({ id: `${s}-${t}`, source: s, target: t, type: 'smoothstep' })),
  }),
});

export const TEMPLATES = [
  make('CV Glow-up', 'seeker', '✨', 'Score your CV against a job, then rewrite it.',
    [[T('cv', 'My CV', 'Paste your CV here'), 0, 0], [T('job', 'Job post', 'Paste the job post here'), 0, 220],
     [S('ats', 'ats'), 340, 110], [S('rewrite', 'cv'), 680, 110], [O('out'), 1020, 110]],
    [['cv', 'ats'], ['job', 'ats'], ['cv', 'rewrite'], ['ats', 'rewrite'], ['rewrite', 'out']]),
  make('Should I Apply?', 'seeker', '🎯', 'Match a job to your profile and get your apply kit.',
    [[T('me', 'My profile / CV', 'Paste your profile or CV'), 0, 0], [T('job', 'Job post', 'Paste the job post'), 0, 220],
     [S('match', 'match'), 340, 110], [S('apply', 'apply'), 680, 110], [O('out'), 1020, 110]],
    [['me', 'match'], ['job', 'match'], ['match', 'apply'], ['job', 'apply'], ['me', 'apply'], ['apply', 'out']]),
  make('Interview Ready', 'seeker', '🎤', 'Prep pack plus salary scripts for the big day.',
    [[T('me', 'My CV'), 0, 0], [T('job', 'Job post'), 0, 220],
     [S('prep', 'prep'), 340, 0], [S('salary', 'salary'), 340, 220], [O('out'), 700, 110]],
    [['me', 'prep'], ['job', 'prep'], ['me', 'salary'], ['job', 'salary'], ['prep', 'out'], ['salary', 'out']]),
  make('Level Up', 'seeker', '📚', 'Find your skill gap and get a week-by-week plan.',
    [[T('me', 'My CV'), 0, 0], [T('goal', 'Dream role', 'Senior Data Analyst, remote'), 0, 220],
     [S('learn', 'learn'), 340, 110], [O('out'), 680, 110]],
    [['me', 'learn'], ['goal', 'learn'], ['learn', 'out']]),
  make('Hire Fast', 'recruiter', '🧲', 'Brief to job post to outreach messages.',
    [[T('notes', 'Role notes', 'Role, team, must-haves, salary range'), 0, 110],
     [S('brief', 'hire'), 340, 110], [S('jd', 'jd'), 680, 0], [S('reach', 'reach out'), 680, 220], [O('out'), 1020, 110]],
    [['notes', 'brief'], ['brief', 'jd'], ['brief', 'reach'], ['jd', 'out'], ['reach', 'out']]),
  make('Screen & Shortlist', 'recruiter', '🏆', 'Rank candidates, then build the interview kit.',
    [[T('jd', 'Job post'), 0, 0], [T('cvs', 'Candidate CVs', 'Paste CVs, one after another'), 0, 220],
     [S('short', 'shortlist'), 340, 110], [S('kit', 'kit'), 680, 110], [O('out'), 1020, 110]],
    [['jd', 'short'], ['cvs', 'short'], ['short', 'kit'], ['jd', 'kit'], ['kit', 'out']]),
  make('Blank canvas', 'any', '⚡', 'Start from scratch. Drag nodes in from the left.', [], []),
];
