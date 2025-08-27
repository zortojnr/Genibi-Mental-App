// Navigation Types
export type RootStackParamList = {
  // Auth Stack
  Login: undefined;
  Register: undefined;
  Anonymous: undefined;
  
  // Main App Stack
  MainTabs: undefined;
  Home: undefined;
  Chatbot: undefined;
  'E-Library': undefined;
  Resources: undefined;
  Support: undefined;
  Referral: undefined;
  Profile: undefined;
  Settings: undefined;
  Notifications: undefined;
  Emergency: undefined;
  Professionals: undefined;
  PeerGroups: undefined;
  AppointmentBooking: { professionalId?: string };
  ResourceDetail: { resourceId: string };
  ChatHistory: undefined;
};

// User Types
export interface User {
  id: string;
  email?: string;
  phone?: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other' | 'prefer_not_to_say';
  institution?: string;
  studyLevel?: 'undergraduate' | 'graduate' | 'postgraduate';
  profilePicture?: string;
  isAnonymous: boolean;
  preferences: UserPreferences;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserPreferences {
  notifications: NotificationSettings;
  theme: 'light' | 'dark' | 'system';
  language: string;
  privacySettings: PrivacySettings;
  accessibilitySettings: AccessibilitySettings;
}

export interface NotificationSettings {
  dailyMotivation: boolean;
  appointmentReminders: boolean;
  professionalMessages: boolean;
  peerGroupMessages: boolean;
  emergencyAlerts: boolean;
  resourceUpdates: boolean;
  quietHours: {
    enabled: boolean;
    startTime: string;
    endTime: string;
  };
}

export interface PrivacySettings {
  shareDataForResearch: boolean;
  allowAnalytics: boolean;
  showOnlineStatus: boolean;
  allowPeerGroupInvites: boolean;
}

export interface AccessibilitySettings {
  fontSize: 'small' | 'medium' | 'large' | 'extra_large';
  highContrast: boolean;
  screenReader: boolean;
  voiceNavigation: boolean;
}

// Authentication Types
export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email?: string;
  phone?: string;
  password: string;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  password: string;
  confirmPassword: string;
  institution?: string;
  studyLevel?: string;
  agreeToTerms: boolean;
}

// Chat Types
export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type: 'text' | 'image' | 'file' | 'quick_reply';
  metadata?: {
    sentiment?: 'positive' | 'negative' | 'neutral';
    riskLevel?: 'low' | 'medium' | 'high' | 'critical';
    category?: string;
    confidence?: number;
  };
  quickReplies?: QuickReply[];
  isEncrypted: boolean;
}

export interface QuickReply {
  id: string;
  text: string;
  payload: string;
}

export interface ChatSession {
  id: string;
  userId: string;
  messages: ChatMessage[];
  startTime: Date;
  endTime?: Date;
  isAnonymous: boolean;
  summary?: string;
  riskAssessment?: RiskAssessment;
}

export interface RiskAssessment {
  level: 'low' | 'medium' | 'high' | 'critical';
  categories: string[];
  recommendations: string[];
  requiresProfessionalHelp: boolean;
  emergencyContact: boolean;
  timestamp: Date;
}

// Resource Types
export interface Resource {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  type: 'article' | 'video' | 'audio' | 'pdf' | 'interactive';
  url?: string;
  filePath?: string;
  thumbnailUrl?: string;
  duration?: number; // in minutes
  readingTime?: number; // in minutes
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  tags: string[];
  author: string;
  publishedAt: Date;
  updatedAt: Date;
  isOfflineAvailable: boolean;
  downloadSize?: number; // in bytes
  rating: number;
  reviewCount: number;
  accessCount: number;
}

export interface ResourceCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  resourceCount: number;
}

// Professional Types
export interface Professional {
  id: string;
  firstName: string;
  lastName: string;
  title: string;
  specializations: string[];
  qualifications: string[];
  experience: number; // in years
  bio: string;
  profilePicture?: string;
  contactInfo: {
    email?: string;
    phone?: string;
    whatsapp?: string;
  };
  availability: Availability[];
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  languages: string[];
  consultationFee?: number;
  currency?: string;
}

export interface Availability {
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  startTime: string; // HH:MM format
  endTime: string; // HH:MM format
  isAvailable: boolean;
}

export interface Appointment {
  id: string;
  userId: string;
  professionalId: string;
  dateTime: Date;
  duration: number; // in minutes
  type: 'video' | 'audio' | 'chat' | 'in_person';
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
  notes?: string;
  meetingLink?: string;
  location?: string;
  preferredLanguage?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  timestamp: Date;
}

export interface PaginatedResponse<T = any> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface PushNotification {
  id: string;
  title: string;
  body: string;
  data?: any;
  type: string;
  timestamp: Date;
  isRead: boolean;
  userId?: string;
}
