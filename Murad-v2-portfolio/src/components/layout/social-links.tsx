import { FaGithub, FaLinkedin, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import { SiUpwork, SiX } from "react-icons/si";

export const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/muradbzuneh",
    Icon: FaGithub,
    hoverClass: "hover:border-slate-900/40 hover:text-slate-950 dark:hover:border-white/40 dark:hover:text-white",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/murad-bzuneh/",
    Icon: FaLinkedin,
    hoverClass: "hover:border-[#0A66C2]/50 hover:text-[#0A66C2] dark:hover:text-[#38bdf8]",
  },
  {
    label: "X",
    href: "https://x.com/MuradBzuneh",
    Icon: SiX,
    hoverClass: "hover:border-slate-900/40 hover:text-slate-950 dark:hover:border-white/40 dark:hover:text-white",
  },
  {
    label: "Upwork",
    href: "https://www.upwork.com/freelancers/muradbzuneh",
    Icon: SiUpwork,
    hoverClass: "hover:border-[#14a800]/50 hover:text-[#14a800] dark:hover:text-[#4ade80]",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/qr/2LC2XHRVIYJ7I1",
    Icon: FaWhatsapp,
    hoverClass: "hover:border-[#25D366]/50 hover:text-[#16a34a] dark:hover:text-[#4ade80]",
  },
  {
    label: "Telegram",
    href: "https://t.me/muradbzuneh",
    Icon: FaTelegramPlane,
    hoverClass: "hover:border-[#26A5E4]/50 hover:text-[#0284c7] dark:hover:text-[#38bdf8]",
  },
];

export function SocialLinks({
  size = 18,
  buttonSize = "size-11",
  showLabels = false,
}: {
  size?: number;
  buttonSize?: string;
  showLabels?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {socialLinks.map(({ label, href, Icon, hoverClass }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          title={label}
          className={`inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 ${
            showLabels ? "gap-2 px-3.5 py-2.5 text-xs font-semibold" : `${buttonSize} p-2.5`
          } ${hoverClass}`}
        >
          <Icon size={size} />
          {showLabels && <span>{label}</span>}
        </a>
      ))}
    </div>
  );
}
