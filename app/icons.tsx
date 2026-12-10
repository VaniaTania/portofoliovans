import type { ReactNode } from "react";

export type IconName =
  | "linkedin"
  | "github"
  | "mail"
  | "location"
  | "code"
  | "database"
  | "palette"
  | "video"
  | "education"
  | "heart"
  | "bulb"
  | "leaf";

type IconProps = {
  name: IconName;
  className?: string;
};

export default function Icon({ name, className }: IconProps) {
  const sharedProps = {
    className,
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true,
  } as const;

  if (name === "linkedin") {
    return (
      <svg {...sharedProps} fill="currentColor">
        <path d="M5.32 7.43a2.07 2.07 0 1 0 0-4.14 2.07 2.07 0 0 0 0 4.14ZM3.54 20.45H7.1V9H3.54v11.45ZM9.34 9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9Z" />
      </svg>
    );
  }

  if (name === "github") {
    return (
      <svg {...sharedProps} fill="currentColor">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.61-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.82a9.55 9.55 0 0 1 2.5.34c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    );
  }

  const strokeProps = {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  const paths: Record<Exclude<IconName, "linkedin" | "github">, ReactNode> = {
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" {...strokeProps} /><path d="m4 7 8 6 8-6" {...strokeProps} /></>,
    location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" {...strokeProps} /><circle cx="12" cy="10" r="2.5" {...strokeProps} /></>,
    code: <><path d="m8 9-3 3 3 3M16 9l3 3-3 3M14 5l-4 14" {...strokeProps} /></>,
    database: <><ellipse cx="12" cy="5" rx="7" ry="3" {...strokeProps} /><path d="M5 5v7c0 1.66 3.13 3 7 3s7-1.34 7-3V5M5 12v7c0 1.66 3.13 3 7 3s7-1.34 7-3v-7" {...strokeProps} /></>,
    palette: <><path d="M12 3a9 9 0 1 0 0 18h1.2a1.8 1.8 0 0 0 1.25-3.1 1.8 1.8 0 0 1 1.25-3.1H17a4 4 0 0 0 4-4C21 6.5 17 3 12 3Z" {...strokeProps} /><circle cx="7.5" cy="10" r=".8" fill="currentColor" /><circle cx="10" cy="6.8" r=".8" fill="currentColor" /><circle cx="14.2" cy="6.8" r=".8" fill="currentColor" /></>,
    education: <><path d="m3 9 9-5 9 5-9 5-9-5Z" {...strokeProps} /><path d="M7 11.5V16c2.7 2 7.3 2 10 0v-4.5M21 9v6" {...strokeProps} /></>,
    heart: <path d="M20.8 5.8a5.5 5.5 0 0 0-7.8 0L12 6.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z" {...strokeProps} />,
    bulb: <><path d="M9 18h6M10 22h4M8.4 14.5A7 7 0 1 1 15.6 14.5C14.6 15.2 14 16 14 18h-4c0-2-.6-2.8-1.6-3.5Z" {...strokeProps} /></>,
    leaf: <><path d="M20 4C12 4 6 8 6 14c0 3 2 5 5 5 6 0 9-7 9-15Z" {...strokeProps} /><path d="M4 21c3-5 7-8 12-11" {...strokeProps} /></>,
    video: <><rect x="3" y="5" width="18" height="14" rx="3" {...strokeProps} /><path d="m10 9 5 3-5 3V9Z" {...strokeProps} /></>,
  };

  return <svg {...sharedProps}>{paths[name]}</svg>;
}
