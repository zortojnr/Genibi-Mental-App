import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, List, Switch, Button, Divider } from 'react-native-paper';
import { useAppSelector, useAppDispatch } from '@/store';
import {
  updateNotificationSettings,
  updatePrivacySettings,
  updateAccessibilitySettings,
  setTheme,
} from '@/store/slices/settingsSlice';
import { logoutUser } from '@/store/slices/authSlice';
import { COLORS } from '@/constants';

const SettingsScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { preferences } = useAppSelector((state) => state.settings);
  const { user } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>

        <List.Item
          title="Daily Motivation"
          description="Receive daily mental health tips"
          right={() => (
            <Switch
              value={preferences.notifications.dailyMotivation}
              onValueChange={(value) => {
                dispatch(updateNotificationSettings({ dailyMotivation: value }));
              }}
            />
          )}
        />

        <List.Item
          title="Appointment Reminders"
          description="Get notified about upcoming appointments"
          right={() => (
            <Switch
              value={preferences.notifications.appointmentReminders}
              onValueChange={(value) => {
                dispatch(updateNotificationSettings({ appointmentReminders: value }));
              }}
            />
          )}
        />

        <List.Item
          title="Professional Messages"
          description="Notifications from mental health professionals"
          right={() => (
            <Switch
              value={preferences.notifications.professionalMessages}
              onValueChange={(value) => {
                dispatch(updateNotificationSettings({ professionalMessages: value }));
              }}
            />
          )}
        />
      </View>

      <Divider />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Privacy</Text>

        <List.Item
          title="Share Data for Research"
          description="Help improve mental health services"
          right={() => (
            <Switch
              value={preferences.privacySettings.shareDataForResearch}
              onValueChange={(value) => {
                dispatch(updatePrivacySettings({ shareDataForResearch: value }));
              }}
            />
          )}
        />

        <List.Item
          title="Allow Analytics"
          description="Help us improve the app experience"
          right={() => (
            <Switch
              value={preferences.privacySettings.allowAnalytics}
              onValueChange={(value) => {
                dispatch(updatePrivacySettings({ allowAnalytics: value }));
              }}
            />
          )}
        />
      </View>

      <Divider />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Accessibility</Text>

        <List.Item
          title="High Contrast"
          description="Improve text readability"
          right={() => (
            <Switch
              value={preferences.accessibilitySettings.highContrast}
              onValueChange={(value) => {
                dispatch(updateAccessibilitySettings({ highContrast: value }));
              }}
            />
          )}
        />

        <List.Item
          title="Screen Reader Support"
          description="Enable screen reader compatibility"
          right={() => (
            <Switch
              value={preferences.accessibilitySettings.screenReader}
              onValueChange={(value) => {
                dispatch(updateAccessibilitySettings({ screenReader: value }));
              }}
            />
          )}
        />
      </View>

      <Divider />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Theme</Text>

        <List.Item
          title="Light Theme"
          onPress={() => dispatch(setTheme('light'))}
          right={() => preferences.theme === 'light' ? <Text>✓</Text> : null}
        />

        <List.Item
          title="Dark Theme"
          onPress={() => dispatch(setTheme('dark'))}
          right={() => preferences.theme === 'dark' ? <Text>✓</Text> : null}
        />
        
        <List.Item
          title="System Default"
          onPress={() => dispatch(setTheme('system'))}
          right={() => preferences.theme === 'system' ? <Text>✓</Text> : null}
        />
      </View>

      <Divider />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>

        <List.Item
          title="About"
          description="App version and information"
          onPress={() => {/* Navigate to about screen */}}
        />

        <List.Item
          title="Terms of Service"
          onPress={() => {/* Navigate to terms screen */}}
        />

        <List.Item
          title="Privacy Policy"
          onPress={() => {/* Navigate to privacy screen */}}
        />

        <List.Item
          title="Contact Support"
          onPress={() => {/* Navigate to support screen */}}
        />
      </View>

      <View style={styles.logoutSection}>
        <Button
          mode="outlined"
          onPress={handleLogout}
          style={styles.logoutButton}
          textColor={COLORS.ERROR}
        >
          Sign Out
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 16,
  },
  logoutSection: {
    padding: 16,
    marginTop: 20,
  },
  logoutButton: {
    borderColor: COLORS.ERROR,
  },
});

export default SettingsScreen;
