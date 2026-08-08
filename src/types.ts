export type PageType = 'home' | 'courses' | 'about' | 'contact' | 'signin' | 'signup' | 'settings';

export type CourseLevel = 'Associate' | 'Expert';
export type CourseCategory = 'Word' | 'Excel' | 'PowerPoint' | 'Outlook';

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  level: CourseLevel;
  price: number;
  priceVnd?: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  studentsCount: number;
  instructor: {
    name: string;
    avatar: string;
    role: string;
  };
  description: string;
  image: string;
  modulesCount: number;
  duration: string;
  features: string[];
  badge?: string;
  isPopular?: boolean;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  avatar: string;
  role: string;
  bio: string;
  language: string;
  joinedDate: string;
  certificationsCount: number;
  enrolledCourses: EnrolledCourse[];
  notifications: NotificationSettings;
}

export interface EnrolledCourse {
  courseId: string;
  title: string;
  category: CourseCategory;
  progress: number; // 0 to 100
  lastAccessed: string;
  completedLessons: number;
  totalLessons: number;
  certificateEarned?: boolean;
  certificateUrl?: string;
}

export interface NotificationSettings {
  emailCourseUpdates: boolean;
  emailPromotions: boolean;
  emailReminders: boolean;
  browserNotifications: boolean;
}

export interface FilterState {
  categories: CourseCategory[];
  levels: CourseLevel[];
  minPrice: number;
  maxPrice: number;
  searchQuery: string;
  sortBy: 'recommended' | 'price-asc' | 'price-desc' | 'rating' | 'popular';
}
