import Ionicons from '@expo/vector-icons/Ionicons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';

import { TAB_ROUTES } from '../constants/app';
import { CommunityScreen } from '../screens/CommunityScreen';
import { DiscoverScreen } from '../screens/DiscoverScreen';
import { ItineraryScreen } from '../screens/ItineraryScreen';
import { MapScreen } from '../screens/MapScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { theme } from '../theme';

const Tab = createBottomTabNavigator();

const tabs = [
  { name: TAB_ROUTES.DISCOVER, component: DiscoverScreen, label: 'Khám phá', icon: 'compass' },
  { name: TAB_ROUTES.MAP, component: MapScreen, label: 'Bản đồ', icon: 'map' },
  {
    name: TAB_ROUTES.ITINERARY,
    component: ItineraryScreen,
    label: 'Lịch trình',
    icon: 'calendar',
  },
  {
    name: TAB_ROUTES.COMMUNITY,
    component: CommunityScreen,
    label: 'Cộng đồng',
    icon: 'people',
  },
  { name: TAB_ROUTES.PROFILE, component: ProfileScreen, label: 'Cá nhân', icon: 'person' },
];

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: theme.colors.background,
    border: theme.colors.border,
    card: theme.colors.surface,
    primary: theme.colors.primary,
    text: theme.colors.text,
  },
};

export function AppNavigator() {
  return (
    <NavigationContainer theme={navigationTheme}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          lazy: true,
          tabBarActiveTintColor: theme.colors.primaryDark,
          tabBarHideOnKeyboard: true,
          tabBarInactiveTintColor: theme.colors.textSubtle,
          tabBarLabelStyle: {
            fontFamily: theme.typography.family.medium,
            fontSize: 10,
            marginBottom: 3,
          },
          tabBarStyle: {
            backgroundColor: theme.colors.surface,
            borderTopColor: theme.colors.border,
            height: theme.layout.tabBarHeight,
            paddingTop: 5,
          },
        }}
      >
        {tabs.map((tab) => (
          <Tab.Screen
            component={tab.component}
            key={tab.name}
            name={tab.name}
            options={{
              tabBarAccessibilityLabel: tab.label,
              tabBarIcon: ({ color, focused, size }) => (
                <Ionicons
                  color={color}
                  name={focused ? tab.icon : `${tab.icon}-outline`}
                  size={focused ? size + 1 : size}
                />
              ),
              tabBarLabel: tab.label,
            }}
          />
        ))}
      </Tab.Navigator>
    </NavigationContainer>
  );
}
