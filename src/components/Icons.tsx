interface IconProps {
  size?: number;
}

function base(size?: number) {
  return {
    width: size ?? 24,
    height: size ?? 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true
  };
}

export function WandIcon({ size }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M4 20 18 6" />
      <path d="m18 6 2-2" strokeWidth={2.4} />
      <path d="M14 3.5 14.6 5M20.5 10l-1.5.6M17 1.8 17.3 3M22.2 7l-1.2.3" strokeWidth={1.4} />
    </svg>
  );
}

export function SunIcon({ size }: IconProps) {
  return (
    <svg {...base(size)}>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19" />
    </svg>
  );
}

export function CalendarIcon({ size }: IconProps) {
  return (
    <svg {...base(size)}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M3.5 9.5h17M8 2.8V6M16 2.8V6" />
      <path d="m9.5 14.5 1.8 1.8 3.4-3.4" />
    </svg>
  );
}

export function CauldronIcon({ size }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M5 10c-1.2 0-2-.8-2-1.7C3 7.4 3.8 6.6 5 6.6h14c1.2 0 2 .8 2 1.7 0 .9-.8 1.7-2 1.7" />
      <path d="M5 10c0 6 2.6 9.5 7 9.5s7-3.5 7-9.5" />
      <path d="M9 3.6c0-.9 1-.9 1 0s1 .9 1 0M13.5 2.6c0-.9 1-.9 1 0s1 .9 1 0" strokeWidth={1.3} />
    </svg>
  );
}

export function MoonIcon({ size }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
      <path d="M17 4.5l.4 1.2 1.2.4-1.2.4-.4 1.2-.4-1.2-1.2-.4 1.2-.4Z" strokeWidth={1.2} />
    </svg>
  );
}

export function BookIcon({ size }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21V5.5Z" />
      <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" />
      <path d="M12 7.2 12.5 9l1.8.5-1.8.5-.5 1.8-.5-1.8L9.7 9.5l1.8-.5Z" strokeWidth={1.2} />
    </svg>
  );
}

export function PlusIcon({ size }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M12 5v14M5 12h14" strokeWidth={2.2} />
    </svg>
  );
}

export function TrashIcon({ size }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M4.5 6.5h15M9.5 6V4.5A1.5 1.5 0 0 1 11 3h2a1.5 1.5 0 0 1 1.5 1.5V6M6.5 6.5 7.4 20a1.5 1.5 0 0 0 1.5 1.4h6.2a1.5 1.5 0 0 0 1.5-1.4l.9-13.5" />
    </svg>
  );
}

export function GripIcon({ size }: IconProps) {
  return (
    <svg {...base(size)}>
      <circle cx="9" cy="6" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="9" cy="12" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="9" cy="18" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="6" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="12" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="18" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SparkleIcon({ size }: IconProps) {
  return (
    <svg {...base(size)}>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z" />
      <path d="M18.5 16.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7Z" strokeWidth={1.3} />
    </svg>
  );
}
