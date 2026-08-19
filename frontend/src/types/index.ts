export type ServiceCategory =
  | "bridal"
  | "hd"
  | "party"
  | "haldi"
  | "birthday"
  | "prosthetic"
  | "engagement"
  | "reception"
  | "groom"
  | "hairstyling"
  | "draping"
  | "facial"
  | "cleanup"
  | "threading"
  | "waxing"
  | "haircut"
  | "hair-treatment"
  | "manicure"
  | "pedicure"
  | "other";

export type ServiceType = "makeup" | "beauty";

export interface Service {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription?: string;
  image?: string;
  category: ServiceCategory;
  type: ServiceType;
  startingPrice?: number;
  currency?: string;
  duration?: string;
  featured: boolean;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  image?: string;
  duration: string;
  feeRange?: { min: number; max: number };
  currency?: string;
  certificate: boolean;
  maxStudents: number;
  featured: boolean;
  available: boolean;
  highlights?: string[];
  modules?: CourseModule[];
}

export interface CourseModule {
  id: string;
  title: string;
  description?: string;
  duration?: string;
  order: number;
}

export type GalleryCategory =
  | "all"
  | "bridal"
  | "makeup"
  | "party"
  | "haldi"
  | "birthday"
  | "engagement"
  | "reception"
  | "prosthetic"
  | "groom"
  | "hairstyling"
  | "draping"
  | "facial"
  | "cleanup"
  | "beauty"
  | "students"
  | "academy"
  | "before-after"
  | "events";

export interface GalleryItem {
  id: string;
  title: string;
  description?: string;
  image: string;
  category: GalleryCategory;
  featured: boolean;
  beforeImage?: string;
  afterImage?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  comment: string;
  rating: number;
  service?: string;
  photo?: string;
  date?: string;
}

export type AchievementType =
  | "award"
  | "certificate"
  | "collaboration"
  | "event"
  | "media"
  | "podcast";

export interface Achievement {
  id: string;
  type: AchievementType;
  title: string;
  description?: string;
  date?: string;
  image?: string;
  verified: boolean;
}

export interface BookingEnquiry {
  name: string;
  phone: string;
  service: string;
  date: string;
  location: string;
  message?: string;
}

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}
