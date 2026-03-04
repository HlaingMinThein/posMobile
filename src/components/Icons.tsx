import React from 'react';
import Feather from 'react-native-vector-icons/Feather';

// Ensure the Feather font is loaded (no-op on Android; resolves missing glyphs on iOS)
Feather.loadFont?.();

type IconProps = {
  color?: string;
  size?: number;
};

export const HomeIcon = (props: IconProps) => <Feather name="home" {...props} />;
export const Bars3Icon = (props: IconProps) => <Feather name="menu" {...props} />;
export const ShoppingCartIcon = (props: IconProps) => <Feather name="shopping-cart" {...props} />;
export const UserIcon = (props: IconProps) => <Feather name="user" {...props} />;
