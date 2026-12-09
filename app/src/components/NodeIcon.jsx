// HireMode's own duotone icon set. 24px grid: soft tint shapes + crisp strokes.
const T = (p) => <g className="tint">{p}</g>;
const ICONS = {
  text: <>{T(<rect x="5" y="3" width="14" height="18" rx="3" />)}<rect x="5" y="3" width="14" height="18" rx="3" /><path d="M9 8h6M9 12h6M9 16h3" /></>,
  file: <>{T(<path d="M3 8a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />)}<path d="M3 8a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /><path d="M12 11v5M9.5 13.5 12 16l2.5-2.5" /></>,
  profile: <>{T(<circle cx="11" cy="9" r="4" />)}<circle cx="11" cy="9" r="4" /><path d="M4 20c.8-3.4 3.6-5 7-5s6.2 1.6 7 5" /><path d="M19 3v3M17.5 4.5h3" /></>,
  cv: <>{T(<rect x="4" y="3" width="13" height="18" rx="2.5" />)}<rect x="4" y="3" width="13" height="18" rx="2.5" /><path d="M7.5 8h6M7.5 11.5h4" /><path d="m18 13 1.1 2.3 2.4.3-1.8 1.7.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.7 2.4-.3Z" className="solid" /></>,
  ats: <>{T(<path d="M3 16a9 9 0 0 1 18 0Z" />)}<path d="M3 16a9 9 0 0 1 18 0" /><path d="M12 16l4-5" /><circle cx="12" cy="16" r="1.6" className="solid" /><path d="M6 20h12" /></>,
  findjobs: <>{T(<rect x="3" y="8" width="13" height="10" rx="2" />)}<rect x="3" y="8" width="13" height="10" rx="2" /><path d="M7 8V6.5A1.5 1.5 0 0 1 8.5 5h2A1.5 1.5 0 0 1 12 6.5V8" /><circle cx="17" cy="15" r="3.2" /><path d="m19.4 17.4 2.1 2.1" /></>,
  match: <>{T(<circle cx="9" cy="12" r="6" />)}<circle cx="9" cy="12" r="6" /><circle cx="15" cy="12" r="6" /><path d="m10.5 12 1.4 1.4 2.6-2.8" /></>,
  apply: <>{T(<path d="M21 3 3 10.5l7 2.5 2.5 7Z" />)}<path d="M21 3 3 10.5l7 2.5 2.5 7Z" /><path d="m10 13 5-5" /></>,
  tracker: <>{T(<rect x="3" y="4" width="18" height="16" rx="3" />)}<rect x="3" y="4" width="18" height="16" rx="3" /><path d="M8 8v8M12 8v5M16 8v3" /></>,
  prep: <>{T(<path d="M4 5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />)}<path d="M4 5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" /><path d="M17 9h3a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2l-3-2h-3" /></>,
  salary: <>{T(<ellipse cx="9" cy="16" rx="6" ry="2.5" />)}<ellipse cx="9" cy="16" rx="6" ry="2.5" /><path d="M3 16v2.5C3 19.9 5.7 21 9 21s6-1.1 6-2.5V16" /><ellipse cx="9" cy="11" rx="6" ry="2.5" /><path d="M18 11V3M15.5 5.5 18 3l2.5 2.5" /></>,
  learn: <>{T(<path d="M2 5c3-1 7-1 10 1v14c-3-2-7-2-10-1Z" />)}<path d="M2 5c3-1 7-1 10 1v14c-3-2-7-2-10-1Z" /><path d="M22 5c-3-1-7-1-10 1v14c3-2 7-2 10-1Z" /><path d="m15 13 2-2 2 1.5 1.5-3" /></>,
  review: <>{T(<rect x="3" y="5" width="18" height="16" rx="3" />)}<rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 9.5h18M8 3v4M16 3v4" /><path d="m7 17 3-3 2.5 2 4-4.5" /></>,
  brief: <>{T(<rect x="4" y="4" width="16" height="17" rx="2.5" />)}<rect x="4" y="4" width="16" height="17" rx="2.5" /><rect x="8.5" y="2.5" width="7" height="3.5" rx="1.5" className="paper" /><circle cx="12" cy="13" r="3.5" /><circle cx="12" cy="13" r="1" className="solid" /></>,
  jd: <>{T(<path d="M3 10v4a1 1 0 0 0 1 1h3l8 4V5L7 9H4a1 1 0 0 0-1 1Z" />)}<path d="M3 10v4a1 1 0 0 0 1 1h3l8 4V5L7 9H4a1 1 0 0 0-1 1Z" /><path d="M7 15l1.5 5h2.5L10 16" /><path d="M19 9.5a3.5 3.5 0 0 1 0 5M21 7a7 7 0 0 1 0 10" /></>,
  screen: <>{T(<rect x="3" y="3" width="13" height="17" rx="2.5" />)}<rect x="3" y="3" width="13" height="17" rx="2.5" /><path d="M6.5 7.5h6M6.5 11h3" /><circle cx="15.5" cy="15.5" r="3.5" className="paper" /><path d="m18 18 3 3" /></>,
  shortlist: <>{T(<path d="M9 9h6v12H9Z" />)}<path d="M9 9h6v12H9ZM3 13h6v8H3ZM15 15h6v6h-6Z" /><path d="m12 2.5.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3Z" className="solid" /></>,
  outreach: <>{T(<rect x="2" y="6" width="16" height="13" rx="2.5" />)}<rect x="2" y="6" width="16" height="13" rx="2.5" /><path d="m2.5 7.5 7.5 6 7.5-6" /><path d="M20 2v4M18 4h4M21 9.5v2M20 10.5h2" /></>,
  kit: <>{T(<rect x="4" y="3" width="16" height="18" rx="2.5" />)}<rect x="4" y="3" width="16" height="18" rx="2.5" /><path d="m7.5 8.5 1.3 1.3 2.2-2.3M7.5 14.5l1.3 1.3 2.2-2.3M13.5 9h3M13.5 15h3" /></>,
  pipeline: <>{T(<path d="M3 4h18l-6.5 8v6.5l-5 2.5v-9Z" />)}<path d="M3 4h18l-6.5 8v6.5l-5 2.5v-9Z" /><path d="M6.5 8h11" /></>,
  offer: <>{T(<rect x="3" y="5" width="18" height="13" rx="2.5" />)}<rect x="3" y="5" width="18" height="13" rx="2.5" /><path d="M7 9.5h6M7 13h4" /><circle cx="17" cy="15" r="3" className="paper" /><path d="m15.5 17.5-1 4 2.5-1.3 2.5 1.3-1-4" /></>,
  reject: <>{T(<path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />)}<path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" /><path d="M12 14s-3.5-2-3.5-4.2A1.8 1.8 0 0 1 12 8.6a1.8 1.8 0 0 1 3.5 1.2C15.5 12 12 14 12 14Z" className="solid" /></>,
  output: <>{T(<path d="M3 13h5l1.5 3h5l1.5-3h5v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />)}<path d="M3 13 5.5 5h13L21 13v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /><path d="M3 13h5l1.5 3h5l1.5-3h5" /><path d="M12 3v7M9.5 7.5 12 10l2.5-2.5" /></>,
};
export const ICON_KEYS = Object.keys(ICONS);
export default function NodeIcon({ name, size = 28 }) {
  return (
    <svg className="nicon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name] || ICONS.text}
    </svg>
  );
}
