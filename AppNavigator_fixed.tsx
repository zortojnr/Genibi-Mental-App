import React, { useEffect, useState } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { useAppSelector, useAppDispatch } from '@/store';
import { authService } from '@/services/authService';
import { setUser } from '@/store/slices/authSlice';
import { RootStackParamList } from '@/types';
import { COLORS, SCREEN_NAMES } from '@/constants';

// Import screens
import HomeScreen from '../screens/HomeScreen';
import ChatbotScreen from '../screens/ChatbotScreen';
import ELibraryScreen from '../screens/ELibraryScreen';
import ResourcesScreen from '../screens/ResourcesScreen';
import SupportScreen from '../screens/SupportScreen';
import ReferralScreen from '../screens/ReferralScreen';
import AnonymousScreen from '../screens/AnonymousScreen';
import ProfileScreen from '../screens/ProfileScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import SettingsScreen from '../screens/SettingsScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import EmergencyScreen from '../screens/EmergencyScreen';
import ProfessionalsScreen from '../screens/ProfessionalsScreen';
import PeerGroupsScreen from '../screens/PeerGroupsScreen';
import AppointmentBookingScreen from '../screens/AppointmentBookingScreen';
import ResourceDetailScreen from '../screens/ResourceDetailScreen';
import ChatHistoryScreen from '../screens/ChatHistoryScreen';
import LoadingScreen from '../components/common/LoadingScreen';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// Auth Stack
const AuthStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      cardStyle: { backgroundColor: COLORS.BACKGROUND },
    }}>
    <Stack.Screen name={SCREEN_NAMES.LOGIN} component={LoginScreen} />
    <Stack.Screen name={SCREEN_NAMES.REGISTER} component={RegisterScreen} />
    <Stack.Screen name={SCREEN_NAMES.ANONYMOUS} component={AnonymousScreen} />
  </Stack.Navigator>
);

// Main Tab Navigator
const MainTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName: string;

        switch (route.name) {
          case SCREEN_NAMES.HOME:
            iconName = 'home';
            break;
          case SCREEN_NAMES.CHATBOT:
            iconName = 'chat';
            break;
          case SCREEN_NAMES.E_LIBRARY:
            iconName = 'library-books';
            break;
          case SCREEN_NAMES.RESOURCES:
            iconName = 'psychology';
            break;
          case SCREEN_NAMES.SUPPORT:
            iconName = 'support-agent';
            break;
          default:
            iconName = 'help';
        }

        return <Icon name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: COLORS.PRIMARY,
      tabBarInactiveTintColor: COLORS.TEXT_SECONDARY,
      tabBarStyle: {
        backgroundColor: COLORS.SURFACE,
        borderTopColor: COLORS.TEXT_SECONDARY + '20',
      },
      headerStyle: {
        backgroundColor: COLORS.PRIMARY,
      },
      headerTintColor: COLORS.SURFACE,
      headerTitleStyle: {
        fontWeight: 'bold',
      },
    })}>
    <Tab.Screen
      name={SCREEN_NAMES.HOME}
      component={HomeScreen}
      options={{ title: 'Home' }}
    />
    <Tab.Screen
      name={SCREEN_NAMES.CHATBOT}
      component={ChatbotScreen}
      options={{ title: 'AI Chat' }}
    />
    <Tab.Screen
      name={SCREEN_NAMES.E_LIBRARY}
      component={ELibraryScreen}
      options={{ title: 'Library' }}
    />
    <Tab.Screen
      name={SCREEN_NAMES.RESOURCES}
      component={ResourcesScreen}
      options={{ title: 'Resources' }}
    />
    <Tab.Screen
      name={SCREEN_NAMES.SUPPORT}
      component={SupportScreen}
      options={{ title: 'Support' }}
    />
  </Tab.Navigator>
);

// Main App Stack
const AppStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: COLORS.PRIMARY,
      },
      headerTintColor: COLORS.SURFACE,
      headerTitleStyle: {
        fontWeight: 'bold',
      },
    }}>
    <Stack.Screen
      name="MainTabs"
      component={MainTabs}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name={SCREEN_NAMES.REFERRAL}
      component={ReferralScreen}
      options={{ title: 'Professional Referrals' }}
    />
    <Stack.Screen
      name={SCREEN_NAMES.PROFILE}
      component={ProfileScreen}
      options={{ title: 'Profile' }}
    />
    <Stack.Screen
      name={SCREEN_NAMES.SETTINGS}
      component={SettingsScreen}
      options={{ title: 'Settings' }}
    />
    <Stack.Screen
      name={SCREEN_NAMES.NOTIFICATIONS}
      component={NotificationsScreen}
      options={{ title: 'Notifications' }}
    />
    <Stack.Screen
      name={SCREEN_NAMES.EMERGENCY}
      component={EmergencyScreen}
      options={{ title: 'Emergency Support' }}
    />
    <Stack.Screen
      name={SCREEN_NAMES.PROFESSIONALS}
      component={ProfessionalsScreen}
      options={{ title: 'Mental Health Professionals' }}
    />
    <Stack.Screen
      name={SCREEN_NAMES.PEER_GROUPS}
      component={PeerGroupsScreen}
      options={{ title: 'Peer Support Groups' }}
    />
    <Stack.Screen
      name={SCREEN_NAMES.APPOINTMENT_BOOKING}
      component={AppointmentBookingScreen}
      options={{ title: 'Book Appointment' }}
    />
    <Stack.Screen
      name={SCREEN_NAMES.RESOURCE_DETAIL}
      component={ResourceDetailScreen}
      options={{ title: 'Resource Details' }}
    />
    <Stack.Screen
      name={SCREEN_NAMES.CHAT_HISTORY}
      component={ChatHistoryScreen}
      options={{ title: 'Chat History' }}
    />
  </Stack.Navigator>
);

const AppNavigator: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, isLoading } = useAppSelector((state) => state.auth);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const isAuth = await authService.isAuthenticated();
        if (isAuth) {
          const user = await authService.getCurrentUser();
          if (user) {
            dispatch(setUser(user));
          }
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
      } finally {
        setIsInitializing(false);
      }
    };

    initializeAuth();
  }, [dispatch]);

  if (isInitializing || isLoading) {
    return <LoadingScreen message="Initializing GENIBI Mental Fitness..." />;
  }

  return isAuthenticated ? <AppStack /> : <AuthStack />;
};

export default AppNavigator;
