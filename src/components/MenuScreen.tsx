import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNav from './BottomNav';

const THEME = {
  primary: '#FF0000',
  background: '#F8F8F8',
  text: '#1A1A1A',
  lightText: '#666666',
  border: '#E8E8E8',
};

const brandData = {
  name: 'Restaurant',
  primaryColor: THEME.primary,
};

const categories = ['Wings', 'Mains', 'Sides', 'Drinks'];

const wingsProducts = [
  {
    id: '1',
    name: '8pc Soy Garlic Wings',
    description: 'Our signature tender wings glazed with sweet soy and aromatic garlic.',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1604908177353-2219100b8c54?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: '2',
    name: '12pc Buffalo Heat',
    description: 'Classic spicy buffalo sauce with a kick of cayenne and vinegar.',
    price: 16.99,
    image: 'https://images.unsplash.com/photo-1514516430032-7f40ed986722?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: '3',
    name: '8pc Honey BBQ',
    description: 'Sweet and smoky BBQ sauce with a hint of local wildflower honey.',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1612874471992-3c36c8c7ba1b?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: '4',
    name: '20pc Party Platter',
    description: 'A mix of flavors perfect for sharing. Choose up to 3 different glazes.',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1604908177715-0ac1c9cf5c3d?w=800&auto=format&fit=crop&q=80',
  },
];

interface ProductCardProps {
  item: (typeof wingsProducts)[0];
  onPress: () => void;
  onAddPress: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ item, onPress, onAddPress }) => (
  <TouchableOpacity style={styles.productCard} onPress={onPress} activeOpacity={0.7}>
    {/* Product Image */}
    <Image source={{ uri: item.image }} style={styles.productImage} />

    {/* Product Info */}
    <View style={styles.productInfo}>
      <Text style={styles.productName}>{item.name}</Text>
      <Text style={styles.productDescription} numberOfLines={2}>
        {item.description}
      </Text>
      <Text style={styles.productPrice}>from ${item.price.toFixed(2)}</Text>
    </View>

    {/* Add Button */}
    <TouchableOpacity
      style={styles.addButton}
      onPress={onAddPress}
      activeOpacity={0.8}
    >
      <Text style={styles.addButtonText}>+</Text>
    </TouchableOpacity>
  </TouchableOpacity>
);

interface MenuScreenProps {
  navigation?: any;
}

const MenuScreen: React.FC<MenuScreenProps> = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');
  const [activeCategory, setActiveCategory] = useState('Wings');
  const [basketCount, setBasketCount] = useState(2);
  const [basketTotal, setBasketTotal] = useState(25.98);

  const handleProductPress = (product: (typeof wingsProducts)[0]) => {
    if (navigation?.navigate) {
      navigation.navigate('ProductDetail', { product });
    } else {
      console.log('Navigate to ProductDetail:', product.name);
    }
  };

  const handleAddProduct = () => {
    setBasketCount((prev) => prev + 1);
    setBasketTotal((prev) => (prev + 12.99 * 100) / 100);
  };

  const handleTabPress = (tab: 'Home' | 'Menu' | 'Cart' | 'Profile') => {
    if (navigation?.navigate) {
      navigation.navigate(tab);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        scrollEnabled={true}
      >
        {/* Header: Search Bar */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder={`Search ${brandData.name} menu...`}
            placeholderTextColor={THEME.lightText}
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        {/* Ordering Location */}
        <TouchableOpacity style={styles.locationSelector}>
          <Text style={styles.locationText}>
            Ordering from: Downtown Kitchen
          </Text>
          <Text style={styles.dropdownIcon}>∨</Text>
        </TouchableOpacity>

        {/* Category Navigation */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryContainer}
          contentContainerStyle={styles.categoryContent}
        >
          {categories.map((category) => {
            const isActive = category === activeCategory;
            return (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryPill,
                  isActive && {
                    backgroundColor: THEME.primary,
                  },
                ]}
                onPress={() => setActiveCategory(category)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    isActive && { color: '#fff', fontWeight: '700' },
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Wings Selection Title */}
        <View style={styles.sectionTitleContainer}>
          <Text style={styles.sectionTitle}>{activeCategory} Selection</Text>
        </View>

        {/* Product List */}
        <FlatList
          scrollEnabled={false}
          data={wingsProducts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProductCard
              item={item}
              onPress={() => handleProductPress(item)}
              onAddPress={handleAddProduct}
            />
          )}
        />
      </ScrollView>

      {/* Floating Action Button - View Basket */}
      <View style={styles.basketButtonContainer}>
        <TouchableOpacity
          style={styles.basketButton}
          activeOpacity={0.8}
          onPress={() => navigation?.navigate?.('Cart')}
        >
          <Text style={styles.basketButtonLeftText}>
            View Basket ({basketCount} items)
          </Text>
          <Text style={styles.basketButtonRightText}>
            ${basketTotal.toFixed(2)}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Navigation */}
      <BottomNav activeTab="Menu" onTabPress={handleTabPress} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    // extra bottom padding so content is not hidden behind basket + nav
    paddingBottom: 200,
  },
  // Search Bar
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.background,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 12,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: THEME.text,
  },

  // Location Selector
  locationSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    marginBottom: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: THEME.border,
  },
  locationText: {
    fontSize: 14,
    color: THEME.lightText,
    fontWeight: '500',
  },
  dropdownIcon: {
    fontSize: 12,
    color: THEME.lightText,
  },

  // Category Navigation
  categoryContainer: {
    marginBottom: 20,
  },
  categoryContent: {
    paddingRight: 16,
  },
  categoryPill: {
    backgroundColor: THEME.background,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 10,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: THEME.text,
  },

  // Section Title
  sectionTitleContainer: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: THEME.text,
  },

  // Product Card
  productCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: THEME.border,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  productImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
    marginRight: 12,
    backgroundColor: THEME.background,
  },
  productInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  productName: {
    fontSize: 15,
    fontWeight: '700',
    color: THEME.text,
    marginBottom: 4,
  },
  productDescription: {
    fontSize: 13,
    color: THEME.lightText,
    lineHeight: 18,
    marginBottom: 6,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: THEME.primary,
  },

  // Add Button
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: THEME.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    shadowColor: THEME.primary,
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  addButtonText: {
    fontSize: 24,
    color: '#fff',
    fontWeight: '700',
  },

  // Basket Button Container
  basketButtonContainer: {
    position: 'absolute',
    // lift above bottom nav (~60) with comfortable spacing
    bottom: 110,
    left: 16,
    right: 16,
    zIndex: 10,
  },
  basketButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: THEME.primary,
    borderRadius: 28,
    paddingHorizontal: 20,
    paddingVertical: 14,
    shadowColor: THEME.primary,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  basketButtonLeftText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  basketButtonRightText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
});

export default MenuScreen;
