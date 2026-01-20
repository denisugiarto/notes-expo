import { Ionicons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'
import React from 'react'

import { HapticTab } from '@/components/haptic-tab'
import { AddIcon, Icon } from '@/components/ui/icon'
import { Colors } from '@/constants/theme'
import { useColorScheme } from '@/hooks/use-color-scheme'
import { View } from 'react-native'

export default function TabLayout() {
  const colorScheme = useColorScheme()

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          height: 84,
          backgroundColor: '#fff',
          paddingTop: 8,
          paddingHorizontal: 8,
        },
        tabBarIconStyle: {
          width: 32,
          height: 32,
          padding: 0,
          margin: 0,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          lineHeight: 10,
          color: '#827D89',
          paddingTop: 8,
        },
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <Ionicons size={32} name='home-outline' color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name='finished'
        options={{
          title: 'Finished',
          tabBarBadgeStyle: { borderRadius: 25 },
          tabBarIcon: ({ color }) => (
            <Ionicons name='checkmark-circle' size={32} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name='create'
        options={{
          title: 'Create',
          tabBarLabelStyle: {
            display: 'none',
          },
          tabBarIconStyle: {
            width: 80,
            height: 80,
            position: 'absolute',
            top: -60,
            borderRadius: 50,
            borderWidth: 8,
            borderColor: '#FFFFFF80',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          },
          tabBarIcon: ({ color, focused }) => (
            <View
              className={`${focused ? 'bg-[#9C6ADB]' : 'bg-[' + color + ']'} p-4 rounded-full`}
            >
              <Icon
                as={AddIcon}
                color='white'
                size='2xl'
                className={`${focused ? 'bg-[#9C6ADB]' : 'bg-[' + color + ']'} rounded-full`}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name='search'
        options={{
          title: 'Search',
          tabBarIcon: ({ color }) => (
            <Ionicons name='search' size={32} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name='settings'
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => (
            <Ionicons name='settings-outline' size={32} color={color} />
          ),
        }}
      />
    </Tabs>
  )
}
