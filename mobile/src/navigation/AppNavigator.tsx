import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { useAuth } from '../context/AuthContext';

import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import EventsScreen from '../screens/EventsScreen';
import CandidateProfileScreen from '../screens/CandidateProfileScreen';
import QRCodeScreen from '../screens/QRCodeScreen';
import ScannerScreen from '../screens/ScannerScreen';
import VoteScreen from '../screens/VoteScreen';
import RankingScreen from '../screens/RankingScreen';
import AdminDashboardScreen from '../screens/AdminDashboardScreen';

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Register: undefined;
  MainTabs: undefined;
  CandidateProfile: { candidateId: string };
  QRCode: { candidateId: string; eventId: string };
  Scanner: { eventId: string };
  Vote: { candidateId: string; eventId: string };
  AdminDashboard: { eventId?: string };
};

export type TabParamList = {
  Home: undefined;
  Events: undefined;
  Ranking: undefined;
  Profile: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const TabIcon = ({ name, focused }: { name: keyof typeof Ionicons.glyphMap; focused: boolean }) => (
  <Ionicons
    name={name}
    size={24}
    color={focused ? Colors.primary : Colors.textMuted}
  />
);

const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: {
        backgroundColor: Colors.tabBar,
        borderTopColor: Colors.tabBarBorder,
        borderTopWidth: 1,
        height: 80,
        paddingBottom: 20,
        paddingTop: 10,
      },
      tabBarActiveTintColor: Colors.primary,
      tabBarInactiveTintColor: Colors.textMuted,
      tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
    }}
  >
    <Tab.Screen
      name="Home"
      component={HomeScreen}
      options={{
        tabBarLabel: 'Accueil',
        tabBarIcon: ({ focused }) => <TabIcon name="home" focused={focused} />,
      }}
    />
    <Tab.Screen
      name="Events"
      component={EventsScreen}
      options={{
        tabBarLabel: 'Événements',
        tabBarIcon: ({ focused }) => <TabIcon name="calendar" focused={focused} />,
      }}
    />
    <Tab.Screen
      name="Ranking"
      component={RankingScreen}
      options={{
        tabBarLabel: 'Classement',
        tabBarIcon: ({ focused }) => <TabIcon name="trophy" focused={focused} />,
      }}
    />
    <Tab.Screen
      name="Profile"
      component={QRCodeScreen}
      options={{
        tabBarLabel: 'Profil',
        tabBarIcon: ({ focused }) => <TabIcon name="person" focused={focused} />,
      }}
    />
  </Tab.Navigator>
);

export const AppNavigator = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen
              name="CandidateProfile"
              component={CandidateProfileScreen}
              options={{ animation: 'slide_from_right' }}
            />
            <Stack.Screen
              name="QRCode"
              component={QRCodeScreen}
              options={{ animation: 'slide_from_right' }}
            />
            <Stack.Screen
              name="Scanner"
              component={ScannerScreen}
              options={{ animation: 'slide_from_bottom' }}
            />
            <Stack.Screen
              name="Vote"
              component={VoteScreen}
              options={{ animation: 'slide_from_right' }}
            />
            <Stack.Screen
              name="AdminDashboard"
              component={AdminDashboardScreen}
              options={{ animation: 'slide_from_right' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
