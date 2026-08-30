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

// =============================================
// ENQUIRIES & ENROLLMENTS (Phase 2E)
// =============================================
export type EnquiryStatus = "Pending" | "Reviewed" | "Contacted" | "Closed";

export type EnquiryType =
  | "MAKEUP"
  | "BEAUTY"
  | "COURSE"
  | "GENERAL"
  | "OTHER";

export interface UserSummary {
  id: number;
  full_name: string;
  email: string;
}

export interface AdminUser {
  id: number;
  full_name: string;
  email: string;
  role: string;
  created_at: string;
  updated_at: string;
}

export interface AdminStats {
  total_users: number;
  total_enquiries: number;
  pending_enquiries: number;
  total_enrollments: number;
  pending_enrollments: number;
  approved_enrolled_students: number;
  completed_students: number;
}

export interface UserEnquiry {
  id: number;
  user_id?: number | null;
  user?: UserSummary | null;
  name: string;
  email: string;
  phone?: string | null;
  subject?: string | null;
  message: string;
  enquiry_type: EnquiryType | string;
  status: EnquiryStatus;
  created_at: string;
  updated_at: string;
}

export type EnrollmentStatus =
  | "PENDING"
  | "APPROVED"
  | "ENROLLED"
  | "COMPLETED"
  | "CANCELLED";

export type CompletionStatus = "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";

export interface CourseSummary {
  id: number;
  title: string;
  slug: string;
}

export interface UserEnrollment {
  id: number;
  user_id: number;
  user?: UserSummary | null;
  course_id: number;
  status: EnrollmentStatus;
  completion_status: CompletionStatus;
  created_at: string;
  updated_at: string;
  course?: CourseSummary | null;
}

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

// =============================================
// PAYMENTS (Phase 2G)
// =============================================
export type PaymentStatus =
  | "PENDING"
  | "PROCESSING"
  | "PAID"
  | "FAILED"
  | "REFUNDED"
  | "VERIFIED";

export interface UserPayment {
  id: number;
  user_id: number;
  enrollment_id?: number | null;
  amount: string | number;
  currency: string;
  provider?: string | null;
  provider_payment_id?: string | null;
  razorpay_order_id?: string | null;
  status: PaymentStatus;
  created_at: string;
  updated_at: string;
  enrollment?: UserEnrollment | null;
}

export interface AdminPayment extends UserPayment {
  user?: UserSummary | null;
}

export interface PaymentOrderResponse {
  payment_id: number;
  order_id: string;
  amount: number;
  currency: string;
  key_id: string;
  receipt: string;
}

export interface PaymentVerifyRequest {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}
