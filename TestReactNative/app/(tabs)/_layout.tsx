import { Tabs } from 'expo-router';
import { Image } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: '#ffffff',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Главная',
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('../../assets/icons/Home-1--Streamline-Sharp.svg')}
              style={{
                width: 20,
                height: 20,
                tintColor: focused ? '#007AFF' : '#8E8E93',
              }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Профиль',
          tabBarIcon: ({ focused, color, size }) => (
            <Image
              source={require('../../assets/icons/Investing-And-Banking--Streamline-Sharp.svg')}
              style={{
                width: size,
                height: size,
                tintColor: focused ? '#007AFF' : '#8E8E93',
              }}
            />
          ),
        }}
      />
    </Tabs>
  );
}


