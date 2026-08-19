import type {
  Service,
  ServiceType,
  Course,
  CourseModule,
  GalleryItem,
  Testimonial,
  Achievement,
} from "@/types";

const PLACEHOLDER_IMG = "https://placehold.co/800x600/f5f0e6/333333?text=Image+Pending";

// =============================================
// SERVICES
// =============================================

export const MAKEUP_SERVICES: Service[] = [
  {
    id: "1",
    name: "Bridal Makeup",
    slug: "bridal-makeup",
    shortDescription: "Full-day bridal glamour with premium products that last through every moment of your celebration.",
    fullDescription:
      "Our signature bridal package includes a consultation, trial, HD makeup application, touch-ups during the ceremony, and long-lasting wear for both the wedding day and reception. We use only professional-grade products.",
    image: PLACEHOLDER_IMG,
    category: "bridal",
    type: "makeup",
    duration: "3-4 hours",
    featured: true,
  },
  {
    id: "2",
    name: "HD Makeup",
    slug: "hd-makeup",
    shortDescription: "High-definition, camera-ready finish designed for photography and video.",
    fullDescription:
      "HD makeup uses light-reflecting pigments and specialized techniques to create a flawless look under any lighting condition. Perfect for events, photos, and video shoots.",
    image: PLACEHOLDER_IMG,
    category: "hd",
    type: "makeup",
    featured: true,
  },
  {
    id: "3",
    name: "Party Makeup",
    slug: "party-makeup",
    shortDescription: "Bold or subtle looks tailored to your party style and outfit.",
    image: PLACEHOLDER_IMG,
    category: "party",
    type: "makeup",
    featured: true,
  },
  {
    id: "4",
    name: "Engagement Makeup",
    slug: "engagement-makeup",
    shortDescription: "Soft, radiant glamour perfect for engagement portraits and ceremonies.",
    image: PLACEHOLDER_IMG,
    category: "engagement",
    type: "makeup",
    featured: true,
  },
  {
    id: "5",
    name: "Reception Makeup",
    slug: "reception-makeup",
    shortDescription: "Elegant evening looks that photograph beautifully under reception lighting.",
    image: PLACEHOLDER_IMG,
    category: "reception",
    type: "makeup",
    featured: true,
  },
  {
    id: "6",
    name: "Hairstyling",
    slug: "hairstyling",
    shortDescription: "Professional hair design including updos, curls, and traditional styles.",
    image: PLACEHOLDER_IMG,
    category: "hairstyling",
    type: "makeup",
    featured: true,
  },
  {
    id: "7",
    name: "Haldi Makeup",
    slug: "haldi-makeup",
    shortDescription: "Special haldi ceremony makeup resistant to turmeric and water.",
    image: PLACEHOLDER_IMG,
    category: "haldi",
    type: "makeup",
    featured: false,
  },
  {
    id: "8",
    name: "Birthday Makeup",
    slug: "birthday-makeup",
    shortDescription: "Fun, glamorous, or subtle birthday looks for the special celebrant.",
    image: PLACEHOLDER_IMG,
    category: "birthday",
    type: "makeup",
    featured: false,
  },
  {
    id: "9",
    name: "Prosthetic Makeup",
    slug: "prosthetic-makeup",
    shortDescription: "Special effects and character transformation makeup.",
    image: PLACEHOLDER_IMG,
    category: "prosthetic",
    type: "makeup",
    featured: false,
  },
  {
    id: "10",
    name: "Groom Makeup",
    slug: "groom-makeup",
    shortDescription: "Sharp, tailored grooming and subtle enhancement for grooms.",
    image: PLACEHOLDER_IMG,
    category: "groom",
    type: "makeup",
    featured: false,
  },
  {
    id: "11",
    name: "Draping",
    slug: "draping",
    shortDescription: "Professional saree and lehenga draping with accessories styling.",
    image: PLACEHOLDER_IMG,
    category: "draping",
    type: "makeup",
    featured: false,
  },
];

export const BEAUTY_SERVICES: Service[] = [
  {
    id: "b1",
    name: "Facial",
    slug: "facial",
    shortDescription: "Revitalising facials tailored to your skin type using premium products.",
    image: PLACEHOLDER_IMG,
    category: "facial",
    type: "beauty",
    featured: true,
  },
  {
    id: "b2",
    name: "Cleanup",
    slug: "cleanup",
    shortDescription: "Deep cleansing treatment to remove impurities and dead skin.",
    image: PLACEHOLDER_IMG,
    category: "cleanup",
    type: "beauty",
    featured: true,
  },
  {
    id: "b3",
    name: "Threading",
    slug: "threading",
    shortDescription: "Precise eyebrow, upper lip, and facial hair threading.",
    image: PLACEHOLDER_IMG,
    category: "threading",
    type: "beauty",
    featured: false,
  },
  {
    id: "b4",
    name: "Waxing",
    slug: "waxing",
    shortDescription: "Full-body waxing services for smooth, hair-free skin.",
    image: PLACEHOLDER_IMG,
    category: "waxing",
    type: "beauty",
    featured: false,
  },
  {
    id: "b5",
    name: "Haircut",
    slug: "haircut",
    shortDescription: "Professional haircut and styling for all hair types.",
    image: PLACEHOLDER_IMG,
    category: "haircut",
    type: "beauty",
    featured: true,
  },
  {
    id: "b6",
    name: "Hair Treatments",
    slug: "hair-treatments",
    shortDescription: "Nourishing hair treatments for damaged, dry, or dull hair.",
    image: PLACEHOLDER_IMG,
    category: "hair-treatment",
    type: "beauty",
    featured: false,
  },
  {
    id: "b7",
    name: "Manicure",
    slug: "manicure",
    shortDescription: "Complete hand care including shaping, buffing, and polish.",
    image: PLACEHOLDER_IMG,
    category: "manicure",
    type: "beauty",
    featured: true,
  },
  {
    id: "b8",
    name: "Pedicure",
    slug: "pedicure",
    shortDescription: "Relaxing foot care treatment with exfoliation and massage.",
    image: PLACEHOLDER_IMG,
    category: "pedicure",
    type: "beauty",
    featured: false,
  },
];

export function getFeaturedServices(): Service[] {
  return [...MAKEUP_SERVICES, ...BEAUTY_SERVICES].filter((s) => s.featured);
}

export function getServicesByType(type: ServiceType): Service[] {
  if (type === "makeup") return MAKEUP_SERVICES;
  if (type === "beauty") return BEAUTY_SERVICES;
  return [];
}

// =============================================
// COURSES
// =============================================

export const COURSES: Course[] = [
  {
    id: "c1",
    title: "Professional Makeup Course",
    slug: "professional-makeup-course",
    description:
      "A comprehensive program combining theory and hands-on practical training inprofessional makeup artistry. Suitable for beginners and those looking to advance their skills.",
    image: PLACEHOLDER_IMG,
    duration: "4 months",
    feeRange: { min: 30000, max: 40000 },
    currency: "INR",
    certificate: true,
    maxStudents: 15,
    featured: true,
    available: true,
    highlights: [
      "Beginner & Advanced curriculum",
      "4 months hands-on training",
      "Professional certificate provided",
      "Small batch learning (max 15 students)",
      "Recommended product suppliers included",
      "Post-course professional guidance",
    ],
  },
];

// =============================================
// GALLERY
// =============================================

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Bridal Glow",
    description: "Traditional bridal look with fresh flowers and HD makeup",
    image: PLACEHOLDER_IMG,
    category: "bridal",
    featured: true,
  },
  {
    id: "g2",
    title: "Wedding Reception",
    description: "Evening glam for a reception cocktail look",
    image: PLACEHOLDER_IMG,
    category: "reception",
    featured: true,
  },
  {
    id: "g3",
    title: "Student Training",
    description: "Students practicing contouring techniques in class",
    image: PLACEHOLDER_IMG,
    category: "students",
    featured: true,
  },
  {
    id: "g4",
    title: "Party Glam",
    description: "Bold party look with glitter and highlighter",
    image: PLACEHOLDER_IMG,
    category: "party",
    featured: true,
  },
  {
    id: "g5",
    title: "Before & After - Bridal",
    description: "Transformation from natural to bridal glam",
    image: PLACEHOLDER_IMG,
    category: "before-after",
    featured: true,
    beforeImage: PLACEHOLDER_IMG,
    afterImage: PLACEHOLDER_IMG,
  },
  {
    id: "g6",
    title: "Festival Look",
    description: "Haldi ceremony makeup resistant to turmeric",
    image: PLACEHOLDER_IMG,
    category: "haldi",
    featured: false,
  },
  {
    id: "g7",
    title: "Hair Artistry",
    description: "Intricate bridal upstyle with fresh gajra",
    image: PLACEHOLDER_IMG,
    category: "hairstyling",
    featured: false,
  },
  {
    id: "g8",
    title: "Academy Classroom",
    description: "Small batch hands-on training session in progress",
    image: PLACEHOLDER_IMG,
    category: "academy",
    featured: false,
  },
];

export function getFeaturedGallery(limit = 8): GalleryItem[] {
  return GALLERY_ITEMS.filter((g) => g.featured).slice(0, limit);
}

// =============================================
// TESTIMONIALS
// =============================================

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Placeholder — Real testimonials will appear here once provided.",
    comment: "Testimonials from real clients will be displayed here once verified by the business owner.",
    rating: 5,
  },
];

// =============================================
// ACHIEVEMENTS
// =============================================

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "a1",
    type: "certificate",
    title: "Government-certified makeup artist training program",
    description: "Verified certification in professional makeup artistry.",
    verified: false,
  },
];

export const BUSINESS_STATS = [
  { label: "Years Experience", value: "5+" },
  { label: "Clients Served", value: "100+", verified: false },
];
