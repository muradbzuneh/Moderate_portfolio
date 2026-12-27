import { FaGithub, FaLinkedin, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import { SiUpwork, SiX } from "react-icons/si";

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/muradbzuneh", Icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/murad-bzuneh/", Icon: FaLinkedin },
  { label: "X", href: "https://x.com/MuradBzuneh", Icon: SiX },
  { label: "Upwork", href: "https://www.upwork.com/freelancers/muradbzuneh", Icon: SiUpwork },
  { label: "WhatsApp", href: "https://wa.me/qr/2LC2XHRVIYJ7I1", Icon: FaWhatsapp },
  { label: "Telegram", href: "https://t.me/muradbzuneh", Icon: FaTelegramPlane },
];

export function SocialLinks({ size = 17, buttonSize = "size-10" }: { size?: number; buttonSize?: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {socialLinks.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          title={label}
          className={`grid ${buttonSize} place-items-center rounded-full border border-slate-300 text-slate-700 transition-colors hover:border-amber-500 hover:text-amber-600 dark:border-white/15 dark:text-slate-200 dark:hover:border-amber-400 dark:hover:text-amber-300`}
        >
          <Icon size={size} />
        </a>
      ))}
    </div>
  );
}
