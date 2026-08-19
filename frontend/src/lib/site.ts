export const SITE_CONFIG = {
  name: "Shila's Makeover & Academy",
  tagline: "Beauty • Artistry • Education",
  description:
    "Professional makeup services, beauty treatments, and certified makeup training in Yavatmal, Maharashtra.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://shilas-makeover.vercel.app",
  phone: process.env.NEXT_PUBLIC_PHONE_NUMBER ?? "+91-9545247280",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "9545247280",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL ?? "hello@shilas-makeover.com",
  address:
    process.env.NEXT_PUBLIC_BUSINESS_ADDRESS ??
    "Tripura Apartment, Chitalkar Layout, Waghapur Road, Yavatmal, Maharashtra - 445001, India",
  location: "Yavatmal, Maharashtra, India",
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://instagram.com/shilas_makeover_",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? "https://youtube.com/@shilas_makeover",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "https://facebook.com/shilas_makeover",
  },
  googleMapsEmbed:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ??
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d0!2sYavatmal!3d20.2307!4d78.2345",
};

export const NAV_LINKS: Array<{ label: string; href: string }> = [
  { label: "Home", href: "/" },
  { label: "Makeup", href: "/makeup" },
  { label: "Beauty", href: "/beauty" },
  { label: "Academy", href: "/academy" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Book", href: "/book" },
];
