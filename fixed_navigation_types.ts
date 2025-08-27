// Navigation Types - Updated to match SCREEN_NAMES constants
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
