import Link from "next/link";
import { getWhatsappGeneralUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

interface WhatsappFloatingButtonProps {
  className?: string;
}

export function WhatsappFloatingButton({ className }: WhatsappFloatingButtonProps) {
  return (
    <Link
      href={getWhatsappGeneralUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "whatsapp-shake fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-colors transition-transform hover:-translate-y-0.5 hover:bg-emerald-600",
        className
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="h-4 w-4"
        fill="currentColor"
      >
        <path d="M19.11 17.32c-.2-.1-1.22-.6-1.41-.66-.19-.07-.33-.1-.47.1-.14.2-.54.66-.66.8-.12.14-.25.16-.45.05-.2-.1-.86-.31-1.64-.98-.6-.53-1.01-1.18-1.13-1.38-.12-.2-.01-.3.09-.4.09-.09.2-.25.3-.38.1-.13.13-.2.2-.33.07-.14.04-.25-.02-.36-.06-.1-.47-1.13-.64-1.55-.17-.4-.34-.35-.47-.36h-.4c-.14 0-.36.05-.55.25-.19.2-.72.7-.72 1.72 0 1.01.74 1.99.84 2.13.1.14 1.46 2.23 3.55 3.12.5.22.88.35 1.18.44.5.16.96.14 1.32.09.4-.06 1.22-.5 1.39-.99.17-.48.17-.9.12-.99-.05-.09-.18-.14-.38-.24Zm-3.1 9.02h-.01c-1.5 0-2.97-.4-4.25-1.16l-.31-.19-3.15.83.84-3.07-.2-.32a9.86 9.86 0 0 1-1.51-5.24c.01-5.46 4.46-9.9 9.93-9.9a9.9 9.9 0 0 1 9.9 9.9c0 5.46-4.44 9.9-9.9 9.9Zm8.45-18.3a11.85 11.85 0 0 0-8.45-3.5c-6.57 0-11.92 5.35-11.93 11.92 0 2.09.55 4.12 1.6 5.9L4 29.05l6.85-1.8a11.9 11.9 0 0 0 5.16 1.17h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.48-8.46Z" />
      </svg>
      WhatsApp
    </Link>
  );
}
