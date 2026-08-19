const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "9545247280";

function encodeMessage(message: string): string {
  return encodeURIComponent(message.trim());
}

function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeMessage(message)}`;
}

interface ServiceEnquiryOptions {
  serviceName?: string;
  customerName?: string;
  phone?: string;
  preferredDate?: string;
  location?: string;
  note?: string;
}

export function serviceEnquiryMessage(opts: ServiceEnquiryOptions): string {
  const parts: string[] = [];
  parts.push("Hi Shila!");
  parts.push(`I'm interested in booking "${opts.serviceName ?? "a service"}" for myself.`);
  if (opts.customerName) parts.push(`Name: ${opts.customerName}`);
  if (opts.phone) parts.push(`Phone: ${opts.phone}`);
  if (opts.preferredDate) parts.push(`Preferred date: ${opts.preferredDate}`);
  if (opts.location) parts.push(`Location: ${opts.location}`);
  if (opts.note) parts.push(`Note: ${opts.note}`);
  parts.push("Looking forward to hearing from you!");
  return parts.join("\n\n");
}

export function academyEnquiryMessage(opts?: {
  customerName?: string;
  phone?: string;
  note?: string;
}): string {
  const parts: string[] = [];
  parts.push(
    "Hi, I'm interested in the professional makeup course at Shila's Makeover & Academy. I would like to know about the upcoming batch and admission details."
  );
  if (opts?.customerName) parts.push(`Name: ${opts.customerName}`);
  if (opts?.phone) parts.push(`Phone: ${opts.phone}`);
  if (opts?.note) parts.push(`Note: ${opts.note}`);
  parts.push("Thank you!");
  return parts.join("\n\n");
}

export function generalContactMessage(opts?: {
  customerName?: string;
  phone?: string;
  note?: string;
}): string {
  const parts: string[] = ["Hi, I'd like to get in touch with you."];
  if (opts?.customerName) parts.push(`Name: ${opts.customerName}`);
  if (opts?.phone) parts.push(`Phone: ${opts.phone}`);
  if (opts?.note) parts.push(`Message: ${opts.note}`);
  return parts.join("\n\n");
}

export function whatsappUrl(message: string): string {
  return buildWhatsAppUrl(message);
}

export function whatsappServiceUrl(serviceName: string): string {
  return whatsappUrl(serviceEnquiryMessage({ serviceName }));
}

export function whatsappAcademyUrl(): string {
  return whatsappUrl(academyEnquiryMessage());
}
