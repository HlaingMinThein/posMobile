import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNav from './BottomNav';

type TabName = 'Home' | 'Menu' | 'Cart' | 'Profile';

type CartItem = {
  id: string;
  name: string;
  options: string;
  price: number;
  qty: number;
};

const initialItems: CartItem[] = [
  { id: '1', name: '10pcs Wings', options: 'Soy Garlic, Pickled Radish', price: 14.99, qty: 1 },
  { id: '2', name: 'Boneless Bites', options: 'Spicy BBQ, Ranch Dip', price: 18.5, qty: 2 },
  { id: '3', name: 'Loaded Fries', options: 'Extra Cheese, Bacon Bits, Jalapeños', price: 8.25, qty: 1 },
];

export default function CartScreen({ navigation }: { navigation?: any }) {
  const [items, setItems] = useState<CartItem[]>(initialItems);

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const estimatedTax = subtotal * 0.08; // sample
    const deliveryFee = 5;
    const total = subtotal + estimatedTax + deliveryFee;
    return {
      subtotal: subtotal.toFixed(2),
      estimatedTax: estimatedTax.toFixed(2),
      deliveryFee: deliveryFee.toFixed(2),
      total: total.toFixed(2),
    };
  }, [items]);

  const handleQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, qty: Math.max(1, item.qty + delta) }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const clearAll = () => setItems([]);

  const handleTabPress = (tab: TabName) => navigation?.navigate?.(tab);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation?.goBack?.()}>
          <Text style={styles.headerIcon}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Basket</Text>
        <Pressable onPress={clearAll}>
          <Text style={styles.clearText}>Clear All</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {items.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemOptions}>{item.options}</Text>
              <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
            </View>
            <View style={styles.stepper}>
              <Pressable style={styles.stepBtn} onPress={() => handleQty(item.id, -1)}>
                <Text style={styles.stepText}>−</Text>
              </Pressable>
              <Text style={styles.qty}>{item.qty}</Text>
              <Pressable style={[styles.stepBtn, styles.stepPlus]} onPress={() => handleQty(item.id, 1)}>
                <Text style={[styles.stepText, { color: '#fff' }]}>+</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.summary}>
        <Row label="Subtotal" value={`$${totals.subtotal}`} />
        <Row label="Estimated Tax" value={`$${totals.estimatedTax}`} />
        <Row label="Delivery Fee" value={`$${totals.deliveryFee}`} />
        <View style={[styles.row, { marginTop: 8 }]}>
          <Text style={[styles.rowLabel, { fontSize: 16, fontWeight: '800' }]}>Total</Text>
          <Text style={[styles.rowValue, { color: '#e11d48', fontSize: 17, fontWeight: '800' }]}>
            ${totals.total}
          </Text>
        </View>
        <Pressable style={styles.checkoutBtn}>
          <Text style={styles.checkoutText}>Proceed to Checkout</Text>
        </Pressable>
      </View>

      <BottomNav activeTab="Cart" onTabPress={handleTabPress} />
    </SafeAreaView>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f5f6f8' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#fff',
  },
  headerIcon: { fontSize: 20, fontWeight: '700', color: '#111827' },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#111827' },
  clearText: { fontSize: 14, fontWeight: '700', color: '#e11d48' },
  scroll: { padding: 16, paddingBottom: 140, gap: 14 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  itemName: { fontSize: 16, fontWeight: '800', color: '#111827', marginBottom: 4 },
  itemOptions: { fontSize: 13, color: '#6b7280', marginBottom: 6 },
  itemPrice: { fontSize: 14, fontWeight: '800', color: '#e11d48' },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 999,
    paddingHorizontal: 6,
    paddingVertical: 6,
  },
  stepBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  stepPlus: { backgroundColor: '#ef4444' },
  stepText: { fontSize: 18, fontWeight: '800', color: '#111827' },
  qty: { minWidth: 26, textAlign: 'center', fontSize: 16, fontWeight: '700', marginHorizontal: 10 },
  summary: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#e5e7eb',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  rowLabel: { fontSize: 14, color: '#4b5563', fontWeight: '600' },
  rowValue: { fontSize: 14, color: '#111827', fontWeight: '700' },
  checkoutBtn: {
    marginTop: 14,
    backgroundColor: '#ef4444',
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#ef4444',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
  },
  checkoutText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
