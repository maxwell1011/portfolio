import { contact, whatsappLink } from "@/content/site";
import { GitHub, LinkedIn, Mail, WhatsApp, XLogo } from "./icons";

export const socials = [
  { label: "Email", href: `mailto:${contact.email}`, Icon: Mail },
  { label: "WhatsApp", href: whatsappLink(), Icon: WhatsApp },
  { label: "LinkedIn", href: contact.linkedin, Icon: LinkedIn },
  { label: "GitHub", href: contact.github, Icon: GitHub },
  { label: "X", href: contact.x, Icon: XLogo },
];

export default function Social({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-2 ${className}`}>
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("mailto") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="grid size-10 place-items-center rounded-full border border-line text-ink-2 transition hover:-translate-y-0.5 hover:border-line-strong hover:text-ink"
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
