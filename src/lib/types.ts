export interface Profile {
  id: string
  created_at: string
  email: string
  first_name: string | null
  last_name: string | null
  full_name: string | null
  avatar_url: string | null
  role: 'student' | 'instructor' | 'admin'
  bio: string | null
  expertise: string | null
  social_links: { twitter?: string; linkedin?: string; website?: string } | null
  is_stripe_seller: boolean
  courses_purchased: string[]
  wishlist: string[]
}

export interface Course {
  id: string
  created_at: string
  creator_id: string
  creator?: Profile
  name: string
  headline: string
  description: string
  price: number
  is_free: boolean
  category_id: string
  subcategory_id: string | null
  category?: Category
  subcategory?: SubCategory
  rating: number
  review_count: number
  enrollment_count: number
  requirements: string[]
  what_you_learn: string[]
  promo_video_url: string | null
  promo_video_source: 'youtube' | 'vimeo' | null
  thumbnail_url: string | null
  status: 'draft' | 'pending' | 'verified'
  sections?: Section[]
  reviews?: Review[]
  level: 'beginner' | 'intermediate' | 'advanced'
  language: string
  duration_total: string
  lesson_count: number
}

export interface Section {
  id: string
  created_at: string
  course_id: string
  name: string
  description: string | null
  order: number
  lessons?: Lesson[]
}

export interface Lesson {
  id: string
  created_at: string
  section_id: string
  name: string
  description: string | null
  info: string | null
  duration_seconds: number
  duration_text: string
  video_file_url: string | null
  video_file_source: 'youtube' | 'vimeo' | null
  order: number
  is_preview: boolean
}

export interface Review {
  id: string
  created_at: string
  course_id: string
  user_id: string
  user?: Profile
  body: string
  rating: number
}

export interface Category {
  id: string
  name: string
  slug: string
  icon: string | null
  course_count: number
  subcategories?: SubCategory[]
}

export interface SubCategory {
  id: string
  name: string
  slug: string
  category_id: string
  course_count: number
}

export interface Conversation {
  id: string
  created_at: string
  updated_at: string
  participants: string[]
  participant_profiles?: Profile[]
  last_message: string | null
  unread_count: number
}

export interface Message {
  id: string
  created_at: string
  conversation_id: string
  sender_id: string
  sender?: Profile
  body: string
  is_read: boolean
}

export interface Enrollment {
  id: string
  created_at: string
  user_id: string
  course_id: string
  course?: Course
  progress: number
  completed_lessons: string[]
  completed_at: string | null
}

export interface PlatformConfig {
  id: string
  platform_fee: number
  site_name: string
  site_description: string
}

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]
