import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNav from './BottomNav';

type TabName = 'Home' | 'Menu' | 'Cart' | 'Profile';

const user = {
  name: 'Hello, Alex!',
  email: 'alex.doe@example.com',
  avatar: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=200&auto=format&fit=crop&q=80',
  tier: 'Gold Member',
  points: 850,
  nextRewardPoints: 150,
  appVersion: '2.4.0',
};

const actions = [
  { label: 'Order History', icon: '📦' },
  { label: 'Saved Addresses', icon: '📍' },
  { label: 'Payment Methods', icon: '💳' },
  { label: 'Help & Support', icon: '❓' },
];

export default function ProfileScreen({ navigation }: { navigation?: any }) {
  const handleTabPress = (tab: TabName) => navigation?.navigate?.(tab);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header Card */}
        <View style={styles.headerCard}>
          <View style={styles.headerLeft}>
            <Image source={{ uri: user.avatar }} style={styles.avatar} />
            <View>
              <Text style={styles.name}>{user.name}</Text>
              <Text style={styles.email}>{user.email}</Text>
            </View>
          </View>
          <Pressable style={styles.editBtn}>
            <Text style={styles.editIcon}>✎</Text>
          </Pressable>
        </View>

        {/* Points Card */}
        <View style={styles.pointsCard}>
          <View style={styles.pointsHeader}>
            <Text style={styles.pointsTier}>★ {user.tier.toUpperCase()}</Text>
          </View>
          <Text style={styles.pointsValue}>{user.points}</Text>
          <Text style={styles.pointsLabel}>Available Points</Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: '75%' }]} />
          </View>
          <Pressable style={styles.scanBtn}>
            <Text style={styles.scanText}>Scan in Store</Text>
          </Pressable>
          <Text style={styles.subtext}>{user.nextRewardPoints} points until your next reward</Text>
        </View>

        {/* Action list */}
        <View style={styles.actionCard}>
          {actions.map((action, idx) => (
            <Pressable key={action.label} style={[styles.actionRow, idx === actions.length - 1 && { borderBottomWidth: 0 }]}>
              <View style={styles.actionLeft}>
                <View style={styles.actionIconWrap}>
                  <Text style={styles.actionIcon}>{action.icon}</Text>
                </View>
                <Text style={styles.actionLabel}>{action.label}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          ))}
        </View>

        {/* Logout */}
        <Pressable style={styles.logout}>
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
        <Text style={styles.version}>APP VERSION {user.appVersion}</Text>
      </ScrollView>

      <BottomNav activeTab="Profile" onTabPress={handleTabPress} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f7f7f9' },
  content: { padding: 16, paddingBottom: 120 },
  headerCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    marginBottom: 12,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#e5e7eb' },
  name: { fontSize: 18, fontWeight: '800', color: '#1f2937' },
  email: { fontSize: 13, color: '#6b7280', marginTop: 2 },
  editBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editIcon: { fontSize: 16, color: '#9ca3af' },

  pointsCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    marginBottom: 12,
  },
  pointsHeader: { marginBottom: 8 },
  pointsTier: { fontSize: 12, fontWeight: '800', color: '#a78bfa', letterSpacing: 0.4 },
  pointsValue: { fontSize: 42, fontWeight: '800', color: '#111827', marginBottom: 4 },
  pointsLabel: { fontSize: 14, color: '#6b7280', marginBottom: 12 },
  progressBarBg: {
    width: '90%',
    height: 8,
    borderRadius: 999,
    backgroundColor: '#e5e7eb',
    overflow: 'hidden',
    marginBottom: 16,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#ef4444',
  },
  scanBtn: {
    backgroundColor: '#ef4444',
    borderRadius: 999,
    paddingVertical: 12,
    paddingHorizontal: 24,
    minWidth: 220,
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#ef4444',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
  },
  scanText: { color: '#fff', fontSize: 15, fontWeight: '800' },
  subtext: { fontSize: 12, color: '#9ca3af', marginTop: 4 },

  actionCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    marginTop: 8,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e7eb',
  },
  actionLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  actionIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff1f2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionIcon: { fontSize: 18 },
  actionLabel: { fontSize: 15, fontWeight: '700', color: '#111827' },
  chevron: { fontSize: 18, color: '#9ca3af' },

  logout: {
    marginTop: 24,
    alignItems: 'center',
  },
  logoutText: { color: '#ef4444', fontSize: 15, fontWeight: '800' },
  version: {
    marginTop: 6,
    fontSize: 11,
    letterSpacing: 1,
    color: '#9ca3af',
    textAlign: 'center',
    marginBottom: 16,
  },
});
