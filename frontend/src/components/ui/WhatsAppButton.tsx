import { type AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  message: string;
  label?: string;
  size?: "sm" | "md" | "lg";
  icon?: boolean;
}

const sizeStyles = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function WhatsAppButton({
  message,
  label = "Book on WhatsApp",
  size = "md",
  icon = true,
  className,
  ...props
}: WhatsAppButtonProps) {
  const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "9545247280";
  const encoded = encodeURIComponent(message.trim());
  const href = `https://wa.me/${phoneNumber}?text=${encoded}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D36F] font-medium text-white transition-all duration-200 hover:bg-[#1ebe65] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D36F]",
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {icon && (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.04 2.01C6.49 2.01 2.02 6.48 2.02 12.03c0 2.12.56 4.16 1.62 5.92l-1.05 3.77a.76.76 0 0 0 .95.95l3.86-1.11c1.68 1.02 3.6 1.54 5.61 1.54 5.55 0 10.04-4.47 10.04-10.02S17.6 2.01 12.04 2.01zm5.46 13.43c-.3.19-1.75 1.01-3.33 1.94-.12.07-.24.14-.34.32-.01.02 0 .04-.01.06 0 .19 0 .31.02.45.06.33.37.99 1.19 1.47 1.22.14.18.29.23.49.14.2-.09 1.66-.81 2.18-2.02.03-.07.06-.13.05-.14.01-.02.01-.03 0-.04s-.66-.29-1.31-.55l-.02-.01c-.36-1.85-.38-1.87-.63-2.03-.19-.12-1.63-.38-1.97-.22-.31.16-1.02.34-1.48.1-.46-.25-.23-.62-.26-.64-.02-.03-.05-.06-.14-.19-.27-.41-.84-1.17-1.17-1.59-.19-.24-.24-.14-.52-.14l-.51.02c-.17 0-.54.06-.86 2.94-.3 2.65-.33 3.75-.33 3.91 0 .16.02.24.11.33.1.09.22.09.48.02.26-.07 1.86-.67 2.84-2.09.07-.1.14-.19.37-.15.23.03 1.53.52 1.74.61.21.09 1.39.21 1.33.69-.02.26-.02.53-1.41.96-.14.04-.28.08-.31.17-.03.09-.07.19-.02.3.06.14.71 1.02.99 1.49.02.05.04.1.02.18 0 0-.01.01 0 0s0 .01.01.01c0 0-.01.01-.01.01l.02-.03c.03-.07.06-.15.08-.24l.08-.29.12-.43.31-1.13a2.3 2.3 0 0 0 1.15 0l.19.05c.19.05.62.47.78.79.15.31.32.62.44.84.12.21.3.49.19.73-.1.24-.38.69-.69.88z" />
        </svg>
      )}
      {label}
    </a>
  );
}
