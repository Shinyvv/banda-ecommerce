import Link from "next/link";
import { MessageCircle } from "lucide-react";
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
        "fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-transform hover:-translate-y-0.5",
        className
      )}
    >
      <MessageCircle className="h-4 w-4" />
      WhatsApp
    </Link>
  );
}
