import type { ReactNode } from "react";

/** Round-ended line icons, drawn on a 20px grid. Sized by the className. */
function Icon({ children, className = "h-5 w-5" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {children}
    </svg>
  );
}

type Props = { className?: string };

export const PhoneIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M3 3h4l1.6 4.2-2.1 1.5a11.5 11.5 0 0 0 4.8 4.8l1.5-2.1L17 13v4h-2.2C8.2 17 3 11.8 3 5.2Z" />
  </Icon>
);

export const TextIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M2.5 3.5h15v10H9l-4 3.5v-3.5H2.5Z" />
  </Icon>
);

export const MailIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M2.5 4.5h15v11h-15ZM3 5l7 6 7-6" />
  </Icon>
);

export const CheckIcon = (props: Props) => (
  <Icon {...props}>
    <path d="m4 10.5 4 4L16.5 6" />
  </Icon>
);

export const MinusIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M5 10h10" />
  </Icon>
);

export const PlusIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M4 10h12M10 4v12" />
  </Icon>
);

export const CloseIcon = (props: Props) => (
  <Icon {...props}>
    <path d="m5 5 10 10M15 5 5 15" />
  </Icon>
);

export const MenuIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M2.5 5h15M2.5 10h15M2.5 15h15" />
  </Icon>
);

export const ChevronIcon = (props: Props) => (
  <Icon {...props}>
    <path d="m5 7.5 5 5 5-5" />
  </Icon>
);

export const PinIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M10 18S4 12.2 4 8a6 6 0 1 1 12 0c0 4.2-6 10-6 10Z" />
    <path d="M10 8h.01" />
  </Icon>
);

export const ComputerIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M2.5 4h15v9.5h-15ZM7 17h6M10 13.5V17" />
  </Icon>
);

export const TabletIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M4.5 2.5h11v15h-11ZM9 15h2" />
  </Icon>
);

export const MobileIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M6 2h8v16H6ZM9 15.5h2" />
  </Icon>
);

export const DownIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M10 3v13M4.5 11l5.5 5.5 5.5-5.5" />
  </Icon>
);
