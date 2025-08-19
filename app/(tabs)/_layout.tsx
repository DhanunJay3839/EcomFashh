import { Tabs } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TabsLayout() {
  return (
    <SafeAreaView style={{flex:1,backgroundColor:'#FFFFFF'}} edges={['bottom']}>
    <Tabs screenOptions={{ headerShown: false,tabBarStyle: {
      height: 55,
     
      backgroundColor:'#FFFFFF'
      
    },
    tabBarLabelStyle: {
      fontSize: 12,
    }, }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused, color, size }) => (
            <MaterialIcons
              name="home"
              size={size}
              color={focused ? 'pink' : 'gray'}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="sidebar"
        options={{
          title: 'Search',
          tabBarIcon: ({ focused, color, size }) => (
            <MaterialIcons
              name="search"
              size={size}
              color={focused ? 'pink' : 'gray'}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Expenses',
          tabBarIcon: ({ focused, color, size }) => (
            <MaterialIcons
              name="attach-money"
              size={size}
              color={focused ? 'pink' : 'gray'}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused, color, size }) => (
            <MaterialIcons
              name="person"
              size={size}
              color={focused ? 'pink' : 'gray'}
            />
          ),
        }}
      />
    </Tabs>
    </SafeAreaView>
  );
}
