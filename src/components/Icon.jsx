// Shared stroke icons (24x24). Decorative by default; pass `label` to expose to screen readers.
const paths = {
  heart: <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z" />,
  handheart: <><path d="M12 11.5s-3.2-1.9-3.2-4.3a1.9 1.9 0 0 1 3.2-1.3 1.9 1.9 0 0 1 3.2 1.3c0 2.4-3.2 4.3-3.2 4.3Z" /><path d="M3 15.5h2.5l3 1.5h4.2a1.3 1.3 0 0 0 0-2.6H10.5M8.5 17l5.8 1.7 6.7-3.3a1.4 1.4 0 0 0-1.2-2.5L14 14.4" /></>,
  lotus: <><path d="M12 19c-2.6-1.6-3.8-4-3.8-6.6 0-2 1.2-3.6 3.8-5.4 2.6 1.8 3.8 3.4 3.8 5.4 0 2.6-1.2 5-3.8 6.6Z" /><path d="M8.2 13.5C5.6 13.3 3.8 12 3 10c2.8-.3 4.6.3 5.6 1.6M15.8 13.5c2.6-.2 4.4-1.5 5.2-3.5-2.8-.3-4.6.3-5.6 1.6M3 19.5c3 .6 6 .1 9-.5 3 .6 6 1.1 9 .5" /></>,
  stethoscope: <><path d="M6 3v6a4 4 0 0 0 8 0V3M4.5 3H7.5M12.5 3h3" /><path d="M10 13v2.5a4.5 4.5 0 0 0 9 0V13" /><circle cx="19" cy="11.2" r="1.8" /></>,
  dish: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><circle cx="9" cy="8.5" r=".8" /><circle cx="15.5" cy="15.5" r=".8" /><circle cx="16" cy="8" r=".8" /></>,
  clipboard: <><rect x="5" y="4.5" width="14" height="16.5" rx="2" /><path d="M9 4.5V3.2h6v1.3M9 12.5h6M9 16h4" /></>,
  chat: <><path d="M4 5.5h16v10.5H10l-4 3.5V16H4Z" /><path d="M8.5 10.7h.01M12 10.7h.01M15.5 10.7h.01" strokeWidth="2.4" /></>,
  user: <><circle cx="12" cy="8.5" r="3.6" /><path d="M5 20c.6-3.6 3.4-5.6 7-5.6s6.4 2 7 5.6" /></>,
  calendar: <><rect x="4" y="5.5" width="16" height="14.5" rx="2" /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M8 13.5h.01M12 13.5h.01M16 13.5h.01M8 16.5h.01M12 16.5h.01" /></>,
  shield: <><path d="M12 3 5 5.8v5.4c0 4.3 2.9 7.9 7 9.3 4.1-1.4 7-5 7-9.3V5.8Z" /><path d="m9 12 2.2 2.2L15.2 10" /></>,
  arrow: <path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  phone: <path d="M5 4h4l1.5 4-2 1.3a11 11 0 0 0 5.2 5.2L15 12.5l4 1.5v4a1.8 1.8 0 0 1-2 1.8C9.8 19.300 4.200 13.700 3.200 6A1.800 1.800 0 0 1 5 4Z" />,
  pin: <><path d="M12 21s-6.5-6-6.5-11a6.500 6.500 0 0 1 13 0c0 5-6.500 11-6.500 11Z" /><circle cx="12" cy="10" r="2.400" /></>,
  instagram: <><rect x="3.500" y="3.500" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r=".6" /></>,
  quote: <path d="M7 17c-1.700-1-2.500-2.700-2.500-5 0-2.800 1.500-5 4-6l.5 1.200c-1.500.8-2.200 1.800-2.300 3.300H9V17Zm8 0c-1.700-1-2.500-2.700-2.500-5 0-2.800 1.500-5 4-6l.5 1.200c-1.500.8-2.200 1.800-2.300 3.300H17V17Z" />,
}

export default function Icon({ name, size = 24, label, className = '', strokeWidth = 1.4 }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {paths[name]}
    </svg>
  )
}
