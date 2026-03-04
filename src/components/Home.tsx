import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNav from './BottomNav';

// Sample data that would normally come from your ERD via an API
const brandData = {
  name: "Restaurant",
  primaryColor: "#FF0000",
  logoUrl: 'https://example.com/logo.png',
};

const userData = {
  name: "Alex",
  points: 850,
  targetPoints: 1000,
  targetItem: "Spicy Chicken Sandwich"
};

const favorites = [
  { id: '1', name: '8pc Soy Garlic Wings', image: 'https://example.com/wings.jpg' },
  { id: '2', name: 'Classic Double Burger', image: 'https://example.com/burger.jpg' },
  { id: '3', name: 'Personal Pizza', image: 'https://example.com/pizza.jpg' },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingTop: 8,
  },
  brandText: {
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  profileIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationBar: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 15,
    color: '#333',
  },
  loyaltyCard: {
    backgroundColor: '#fff8f0',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  loyaltyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
    color: '#1a1a1a',
  },
  pointsText: {
    fontSize: 14,
    color: '#666',
  },
  rewardIcon: {
    fontSize: 32,
  },
  progressSection: {
    marginTop: 8,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  progressPercent: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FF0000',
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#ffe0e0',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFill: {
    height: 6,
    borderRadius: 3,
  },
  progressSubtext: {
    fontSize: 12,
    color: '#888',
    fontStyle: 'italic',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    paddingVertical: 20,
    shadowColor: '#FF0000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  btnIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  btnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  seeAllLink: {
    fontSize: 14,
    fontWeight: '700',
  },
  favCard: {
    width: 140,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 8,
    marginRight: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  imagePlaceholder: {
    width: '100%',
    height: 100,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    marginBottom: 8,
  },
  favName: {
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
    color: '#1a1a1a',
  },
  addAgainBtn: {
    backgroundColor: '#fff5f5',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  addAgainText: {
    fontSize: 12,
    color: '#FF0000',
    fontWeight: '700',
  },
  promotionalBanner: {
    backgroundColor: '#FF6B5B',
    borderRadius: 16,
    padding: 20,
    marginVertical: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  bannerContent: {
    flex: 1,
    marginRight: 12,
  },
  bannerLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 1,
    marginBottom: 4,
  },
  bannerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    lineHeight: 28,
  },
  bannerImage: {
    width: 90,
    height: 90,
    borderRadius: 8,
  },
});

const HomeScreen = ({ navigation }: { navigation?: any }) => {
  const handleTabPress = (tab: 'Home' | 'Menu' | 'Cart' | 'Profile') => {
    if (navigation?.navigate) {
      navigation.navigate(tab);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* 1. Header Area */}
        <View style={styles.header}>
          <Text style={[styles.brandText, { color: brandData.primaryColor }]}>
            {brandData.name.toUpperCase()}
          </Text>
          <TouchableOpacity style={styles.profileIcon}>
            <Text>👤</Text>
          </TouchableOpacity>
        </View>

        {/* 2. Location Bar */}
        <View style={styles.locationBar}>
          <Text style={styles.locationText}>📍 Ordering from: Downtown Kitchen  ∨</Text>
        </View>

        {/* 3. Loyalty Widget */}
        <View style={styles.loyaltyCard}>
          <View style={styles.loyaltyHeader}>
            <View>
              <Text style={styles.welcomeText}>Hello, {userData.name}!</Text>
              <Text style={styles.pointsText}>
                You have{' '}
                <Text style={{ color: brandData.primaryColor, fontWeight: '700' }}>
                  {userData.points}
                </Text>{' '}
                points.
              </Text>
            </View>
            <Text style={styles.rewardIcon}>🎁</Text>
          </View>

          {/* Progress Info */}
          <View style={styles.progressSection}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>Progress to Reward</Text>
              <Text style={styles.progressPercent}>70%</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: '70%', backgroundColor: brandData.primaryColor },
                ]}
              />
            </View>
            <Text style={styles.progressSubtext}>
              15 more points until a free {userData.targetItem}
            </Text>
          </View>
        </View>

        {/* 4. Primary Action Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: brandData.primaryColor }]}
          >
            <Text style={styles.btnIcon}>🛍️</Text>
            <Text style={styles.btnText}>Pickup</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: brandData.primaryColor }]}
          >
            <Text style={styles.btnIcon}>🛵</Text>
            <Text style={styles.btnText}>Delivery</Text>
          </TouchableOpacity>
        </View>

        {/* 5. Your Favorites Carousel */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Favorites</Text>
          <TouchableOpacity>
            <Text style={[styles.seeAllLink, { color: brandData.primaryColor }]}>
              See All
            </Text>
          </TouchableOpacity>
        </View>

        <FlatList
          horizontal
          data={favorites}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.favCard}>
              <View style={styles.imagePlaceholder} />
              <Text style={styles.favName}>{item.name}</Text>
              <TouchableOpacity style={styles.addAgainBtn}>
                <Text style={styles.addAgainText}>+ Add Again</Text>
              </TouchableOpacity>
            </View>
          )}
        />

        {/* 6. Promotional Banner */}
        <View style={styles.promotionalBanner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerLabel}>WEEKEND SPECIAL</Text>
            <Text style={styles.bannerTitle}>20% OFF ALL{'\n'}DESSERTS</Text>
          </View>
          <View style={styles.bannerImage} />
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNav activeTab="Home" onTabPress={handleTabPress} />
    </SafeAreaView>
  );
};

export default HomeScreen;
