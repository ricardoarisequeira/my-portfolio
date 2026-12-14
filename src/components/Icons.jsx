// Small stroke icons, drawn at 16 units and inheriting the text colour.
function Icon({ size = 14, width = 1.5, children }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export const Calendar = () => (
  <Icon size={15} width={1.4}>
    <rect x="2" y="3" width="12" height="11" rx="2" />
    <path d="M2 6.5h12M5.5 1.5v3M10.5 1.5v3" />
  </Icon>
);

export const Pin = () => (
  <Icon size={15} width={1.4}>
    <path d="M8 14.5s5-4.3 5-8.2A5 5 0 0 0 3 6.3c0 3.9 5 8.2 5 8.2z" />
    <circle cx="8" cy="6.3" r="1.8" />
  </Icon>
);

export const Branch = () => (
  <Icon size={15} width={1.4}>
    <circle cx="4.5" cy="3.5" r="1.5" />
    <circle cx="4.5" cy="12.5" r="1.5" />
    <circle cx="11.5" cy="5.5" r="1.5" />
    <path d="M4.5 5v6M11.5 7c0 2.5-2 3-7 4" />
  </Icon>
);

export const Package = () => (
  <Icon>
    <path d="M8 1.8l5.5 3v6.4L8 14.2l-5.5-3V4.8z" />
    <path d="M2.5 4.8L8 7.8l5.5-3M8 7.8v6.4" />
  </Icon>
);

export const Image = () => (
  <Icon>
    <rect x="2" y="2.5" width="12" height="11" rx="2" />
    <circle cx="6" cy="6.5" r="1.3" />
    <path d="M14 11l-3.5-3.5L4 14" />
  </Icon>
);

export const List = () => (
  <Icon>
    <path d="M5.5 4h8M5.5 8h8M5.5 12h8" />
    <circle cx="2.5" cy="4" r=".6" />
    <circle cx="2.5" cy="8" r=".6" />
    <circle cx="2.5" cy="12" r=".6" />
  </Icon>
);

export const Mail = () => (
  <Icon>
    <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
    <path d="M2.5 4.5L8 9l5.5-4.5" />
  </Icon>
);

// Brand marks from content.json (LinkedIn, GitHub), filled.
export function Brand({ icon, size = 14 }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox={icon.viewBox}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d={icon.path} />
    </svg>
  );
}

export const Search = () => (
  <Icon size={18} width={1.5}>
    <circle cx="7" cy="7" r="4.5" />
    <path d="M10.5 10.5L14 14" />
  </Icon>
);

export const File = () => (
  <Icon size={14} width={1.5}>
    <path d="M4 1.5h5.5L13 5v9.5H4z" />
    <path d="M9.5 1.5V5H13" />
  </Icon>
);
