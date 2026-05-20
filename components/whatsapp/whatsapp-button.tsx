import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface WhatsappButtonProps {
  href: string;
  label?: string;
  className?: string;
}

export function WhatsappButton({
  href,
  label = "Consultar por WhatsApp",
  className,
}: WhatsappButtonProps) {
  return (
    <Button asChild className={cn(className)}>
      <Link href={href} target="_blank" rel="noopener noreferrer">
        {label}
      </Link>
    </Button>
  );
}
