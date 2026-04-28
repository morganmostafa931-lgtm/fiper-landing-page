import { WaIcon } from "./Navbar";
import { WA_LINK, WA_LABEL } from "../lib/constants";

export default function FloatingWA() {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={WA_LABEL}
      className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 bg-wa hover:bg-wa-hover text-white font-bold text-sm px-5 py-3.5 rounded-full transition-colors"
      style={{ boxShadow: "0 4px 24px rgba(37,211,102,0.40)" }}
    >
      <WaIcon size={20} />
      <span className="hidden sm:block">{WA_LABEL}</span>
    </a>
  );
}
