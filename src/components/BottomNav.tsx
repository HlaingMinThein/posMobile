import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Bars3Icon, HomeIcon, ShoppingCartIcon, UserIcon } from './Icons';

type TabName = 'Home' | 'Menu' | 'Cart' | 'Profile';

const tabs = [
  { name: 'Home', label: 'HOME', Icon: HomeIcon },
  { name: 'Menu', label: 'MENU', Icon: Bars3Icon },
  { name: 'Cart', label: 'CART', Icon: ShoppingCartIcon },
  { name: 'Profile', label: 'PROFILE', Icon: UserIcon },
] as const;

export default function BottomNav({ activeTab = 'Home', onTabPress }: { activeTab?: TabName, onTabPress?: (t: TabName) => void }) {
  return (
    <View className="flex-row items-center justify-around border-t border-gray-100 bg-white py-3">
      {tabs.map(({ name, label, Icon }) => {
        const isActive = activeTab === name;
        const activeColor = '#4f46e5'; // indigo-600
        const inactiveColor = '#6b7280'; // gray-500

        return (
          <TouchableOpacity
            key={name}
            className="flex-1 items-center"
            onPress={() => onTabPress?.(name)}
          >
            <Icon size={24} color={isActive ? activeColor : inactiveColor} />
            <Text 
              style={{ color: isActive ? activeColor : inactiveColor }}
              className="mt-1 text-[11px] font-semibold"
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}