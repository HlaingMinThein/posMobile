import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNav from './BottomNav';

type Option = { label: string; price?: number };

type ProductDetailProps = {
  route?: any;
  navigation?: any;
};

const sampleProduct = {
  name: '10pcs Wings',
  price: 15,
  description:
    'Our signature double-fried chicken wings are incredibly crispy on the outside and juicy on the inside. Glazed to perfection.',
  image:
    'https://images.unsplash.com/photo-1604908177353-2219100b8c54?w=1200&auto=format&fit=crop&q=80',
};

const sauceOptions: Option[] = [
  { label: 'Soy Garlic', price: 0 },
  { label: 'Spicy', price: 0 },
  { label: 'Half & Half', price: 1 },
];

const sideOptions: Option[] = [
  { label: 'Pickled Radish', price: 0 },
  { label: 'Coleslaw', price: 0 },
];

const toppingOptions: Option[] = [
  { label: 'Extra Dipping Sauce', price: 1.5 },
  { label: 'Fried Garlic', price: 0.5 },
];

export default function ProductDetail({ route, navigation }: ProductDetailProps) {
  const product = route?.params?.product ?? sampleProduct;
  const [selectedSauce, setSelectedSauce] = useState<Option>(sauceOptions[0]);
  const [selectedSide, setSelectedSide] = useState<Option>(sideOptions[0]);
  const [selectedToppings, setSelectedToppings] = useState<Set<string>>(new Set());
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [quantity, setQuantity] = useState(1);

  const toggleTopping = (label: string) => {
    setSelectedToppings((prev) => {
      const next = new Set(prev);
      if (next.has(label)) {
        next.delete(label);
      } else {
        next.add(label);
      }
      return next;
    });
  };

  const totalPrice = useMemo(() => {
    const sauceUpcharge = selectedSauce.price ?? 0;
    const sideUpcharge = selectedSide.price ?? 0;
    let toppingsUpcharge = 0;
    toppingOptions.forEach((t) => {
      if (selectedToppings.has(t.label)) {
        toppingsUpcharge += t.price ?? 0;
      }
    });
    const perItem = product.price + sauceUpcharge + sideUpcharge + toppingsUpcharge;
    return (perItem * quantity).toFixed(2);
  }, [product.price, selectedSauce, selectedSide, selectedToppings, quantity]);

  const goBack = () => navigation?.goBack?.();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.hero}>
          <Image source={{ uri: product.image }} style={styles.heroImage} />
          <View style={styles.heroActions}>
            <Pressable style={styles.circleBtn} onPress={goBack}>
              <Text style={styles.circleBtnText}>←</Text>
            </Pressable>
            <Pressable style={styles.circleBtn}>
              <Text style={styles.circleBtnText}>♡</Text>
            </Pressable>
          </View>
        </View>

        {/* Title */}
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{product.name}</Text>
            <Text style={styles.description}>{product.description}</Text>
          </View>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        </View>

        {/* Sections */}
        <OptionSection
          title="CHOOSE YOUR SAUCE"
          required
          options={sauceOptions}
          selected={selectedSauce.label}
          onSelect={(opt) => setSelectedSauce(opt)}
        />
        <OptionSection
          title="CHOOSE YOUR SIDE"
          required
          options={sideOptions}
          selected={selectedSide.label}
          onSelect={(opt) => setSelectedSide(opt)}
        />
        <OptionSection
          title="EXTRA TOPPINGS"
          optionalLabel="OPTIONAL"
          options={toppingOptions}
          selectedSet={selectedToppings}
          onToggle={(label) => toggleTopping(label)}
          isMulti
        />

        {/* Special instructions */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>SPECIAL INSTRUCTIONS</Text>
          <TextInput
            style={styles.input}
            placeholder="Add notes for the kitchen"
            value={specialInstructions}
            onChangeText={setSpecialInstructions}
            multiline
          />
        </View>

        {/* Spacer for bottom bar */}
        <View style={{ height: 140 }} />
      </ScrollView>

      {/* Bottom bar */}
      <View style={styles.bottomBar}>
        <View style={styles.qtyControl}>
          <Pressable
            style={styles.qtyBtn}
            onPress={() => setQuantity((q) => Math.max(1, q - 1))}
          >
            <Text style={styles.qtyText}>−</Text>
          </Pressable>
          <Text style={styles.qtyValue}>{quantity}</Text>
          <Pressable style={styles.qtyBtn} onPress={() => setQuantity((q) => q + 1)}>
            <Text style={styles.qtyText}>+</Text>
          </Pressable>
        </View>
        <Pressable style={styles.cta} onPress={goBack}>
          <Text style={styles.ctaText}>Add to Basket — ${totalPrice}</Text>
        </Pressable>
      </View>

      <BottomNav
        activeTab="Menu"
        onTabPress={(tab) => navigation?.navigate?.('Tabs', { screen: tab })}
      />
    </SafeAreaView>
  );
}

type OptionSectionProps = {
  title: string;
  required?: boolean;
  optionalLabel?: string;
  options: Option[];
  selected?: string;
  selectedSet?: Set<string>;
  onSelect?: (opt: Option) => void;
  onToggle?: (label: string) => void;
  isMulti?: boolean;
};

function OptionSection({
  title,
  required,
  optionalLabel,
  options,
  selected,
  selectedSet,
  onSelect,
  onToggle,
  isMulti = false,
}: OptionSectionProps) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionLabel}>{title}</Text>
        {required && <Text style={styles.sectionPill}>REQUIRED</Text>}
        {optionalLabel && <Text style={styles.sectionPillAlt}>{optionalLabel}</Text>}
      </View>
      {options.map((opt) => {
        const isChecked = isMulti
          ? selectedSet?.has(opt.label)
          : selected === opt.label;
        return (
          <Pressable
            key={opt.label}
            style={styles.optionRow}
            onPress={() => (isMulti ? onToggle?.(opt.label) : onSelect?.(opt))}
          >
            <View>
              <Text style={styles.optionLabel}>{opt.label}</Text>
              {opt.price ? (
                <Text style={styles.optionPrice}>+${opt.price.toFixed(2)}</Text>
              ) : (
                <Text style={styles.optionPrice}>Free</Text>
              )}
            </View>
            <View
              style={[
                styles.radio,
                isChecked && { borderColor: '#f43f5e', backgroundColor: isMulti ? '#f43f5e' : '#fff' },
              ]}
            >
              {!isMulti && isChecked && <View style={styles.radioDot} />}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f5f6f8' },
  content: { paddingBottom: 0 },
  hero: {
    width: '100%',
    aspectRatio: 3 / 2,
    backgroundColor: '#ddd',
    position: 'relative',
  },
  heroImage: { width: '100%', height: '100%' },
  heroActions: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  circleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleBtnText: { fontSize: 18, fontWeight: '700' },
  headerRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fff',
    alignItems: 'flex-start',
  },
  title: { fontSize: 20, fontWeight: '800', color: '#1f2937', marginBottom: 4 },
  description: { fontSize: 13, color: '#6b7280', lineHeight: 18 },
  price: { fontSize: 16, fontWeight: '800', color: '#111827', marginLeft: 12 },
  section: {
    marginTop: 8,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  sectionLabel: { fontSize: 12, fontWeight: '800', color: '#374151', letterSpacing: 0.4 },
  sectionPill: {
    fontSize: 10,
    fontWeight: '700',
    color: '#ef4444',
    backgroundColor: '#fee2e2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  sectionPillAlt: {
    fontSize: 10,
    fontWeight: '700',
    color: '#6b7280',
    backgroundColor: '#e5e7eb',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e7eb',
  },
  optionLabel: { fontSize: 14, fontWeight: '600', color: '#111827' },
  optionPrice: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#d1d5db',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#f43f5e' },
  input: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 12,
    minHeight: 64,
    backgroundColor: '#f9fafb',
    textAlignVertical: 'top',
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 60,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  qtyControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  qtyText: { fontSize: 18, fontWeight: '700', color: '#111827' },
  qtyValue: { fontSize: 16, fontWeight: '700', marginHorizontal: 10, color: '#111827' },
  cta: {
    flex: 1,
    backgroundColor: '#ef4444',
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#ef4444',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
  },
  ctaText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
