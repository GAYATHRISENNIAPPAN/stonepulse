// app/(tabs)/history.tsx
import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  StatusBar,
  TextInput,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, usePathname } from 'expo-router';

// ─── Theme ────────────────────────────────────────────────────────────────────

const Colors = {
  primary:       '#E2852E',
  secondary:     '#F5C857',
  accent:        '#8AB6C3',
  background:    '#F5F5F5',   // light grey page bg like reference
  surface:       '#FFFFFF',
  textPrimary:   '#1A1A1A',
  textSecondary: '#9AA0AD',   // muted grey subtitles like reference
  border:        '#EBEBEB',
  white:         '#FFFFFF',
  inactive:      '#AAAAAA',
  green:         '#388E3C',
};

const FontFamily = {
  regular:  'SourceSans3_400Regular',
  semiBold: 'SourceSans3_600SemiBold',
  bold:     'SourceSans3_700Bold',
};

const { width: SW } = Dimensions.get('window');

// ─── Types ────────────────────────────────────────────────────────────────────

type HistoryItem = {
  id: string;
  avatar: string;         // initials
  avatarBg: string;
  title: string;          // e.g. "Ravi Kumar — OPD"
  subtitle: string;       // e.g. "General Checkup · Ward 3"
  type: 'admission' | 'discharge' | 'payment' | 'lab' | 'surgery' | 'opd';
  amount?: string;
  date: string;           // e.g. "Mar 24"
  status: 'completed' | 'pending' | 'cancelled';
  isCredit?: boolean;
};

// ─── Mock Data ────────────────────────────────────────────────────────────────

const TODAY_ITEMS: HistoryItem[] = [
  {
    id: '1', avatar: 'RK', avatarBg: '#FBBF24',
    title: 'Ravi Kumar — OPD',
    subtitle: 'General Checkup · Ward 3',
    type: 'opd', amount: '₹500', date: 'Mar 24', status: 'completed',
  },
  {
    id: '2', avatar: 'MS', avatarBg: '#34D399',
    title: 'Meena Sharma — Surgery',
    subtitle: 'Appendectomy · OT Block 2',
    type: 'surgery', amount: '₹42,000', date: 'Mar 24', status: 'completed',
  },
  {
    id: '3', avatar: 'AP', avatarBg: '#60A5FA',
    title: 'Arjun Patel — Lab',
    subtitle: 'Blood Panel · Lab B',
    type: 'lab', amount: '₹1,200', date: 'Mar 24', status: 'pending',
  },
  {
    id: '4', avatar: 'PR', avatarBg: '#A78BFA',
    title: 'Payment Received',
    subtitle: 'Invoice #11223 · Ref: 6789',
    type: 'payment', amount: '+₹8,500', date: 'Mar 24',
    status: 'completed', isCredit: true,
  },
];

const THIS_WEEK_ITEMS: HistoryItem[] = [
  {
    id: '5', avatar: 'SK', avatarBg: '#F472B6',
    title: 'Sunita Krishnan — Admission',
    subtitle: 'Room 204 · General Ward',
    type: 'admission', amount: '₹3,000', date: 'Mar 22', status: 'completed',
  },
  {
    id: '6', avatar: 'VN', avatarBg: '#FBBF24',
    title: 'Vijay Nair — Discharge',
    subtitle: 'Room 110 · Cleared',
    type: 'discharge', amount: '₹28,400', date: 'Mar 21', status: 'completed',
  },
  {
    id: '7', avatar: 'DT', avatarBg: '#F87171',
    title: 'Deepa Thomas — OPD',
    subtitle: 'Cardiology · Dr. Alan',
    type: 'opd', amount: '₹800', date: 'Mar 20', status: 'cancelled',
  },
  {
    id: '8', avatar: 'MR', avatarBg: '#34D399',
    title: 'Mohan Raj — Lab',
    subtitle: 'X-Ray + MRI · Radiology',
    type: 'lab', amount: '₹5,600', date: 'Mar 19', status: 'completed',
  },
];

const THIS_MONTH_ITEMS: HistoryItem[] = [
  {
    id: '9', avatar: 'KP', avatarBg: '#FB923C',
    title: 'Kavya Pillai — Surgery',
    subtitle: 'Knee Replacement · OT 1',
    type: 'surgery', amount: '₹1,10,000', date: 'Mar 15', status: 'completed',
  },
  {
    id: '10', avatar: 'RS', avatarBg: '#818CF8',
    title: 'Ramesh Shetty — Admission',
    subtitle: 'ICU · Critical Care',
    type: 'admission', amount: '₹12,000', date: 'Mar 10', status: 'completed',
  },
];

// ─── Tabs ─────────────────────────────────────────────────────────────────────

const TABS = [
  { label: 'Home',     route: '/home',     icon: '🏠' },
  { label: 'History',  route: '/history',  icon: '📋' },
  { label: 'Add',      route: '/add',      icon: '➕' },
  { label: 'Schedule', route: '/schedule', icon: '📅' },
  { label: 'Profile',  route: '/profile',  icon: '👤' },
];

// ─── Bottom Tab Bar ───────────────────────────────────────────────────────────

function BottomTabBar() {
  const router   = useRouter();
  const pathname = usePathname();
  const insets   = useSafeAreaInsets();
  const animatedValues = useRef(TABS.map(() => new Animated.Value(1))).current;

  const handlePress = (route: string, index: number) => {
    Animated.sequence([
      Animated.timing(animatedValues[index], { toValue: 0.8, duration: 80, useNativeDriver: true }),
      Animated.timing(animatedValues[index], { toValue: 1,   duration: 80, useNativeDriver: true }),
    ]).start();
    router.push(route as any);
  };

  return (
    <View style={[tb.container, { paddingBottom: insets.bottom || 12 }]}>
      {TABS.map((tab, index) => {
        const isActive =
          pathname === tab.route ||
          (tab.route === '/' && (pathname === '' || pathname === '/'));
        return (
          <TouchableOpacity
            key={tab.route}
            onPress={() => handlePress(tab.route, index)}
            style={tb.tab}
            activeOpacity={0.8}
          >
            <Animated.View style={[
              tb.tabContent,
              isActive && tb.activeTabContent,
              { transform: [{ scale: animatedValues[index] }] },
            ]}>
              {tab.label === 'Add' ? (
                <View style={tb.addButton}>
                  <Text style={tb.addIcon}>{tab.icon}</Text>
                </View>
              ) : (
                <>
                  <Text style={tb.icon}>{tab.icon}</Text>
                  <Text style={[tb.label, isActive && tb.activeLabel]}>{tab.label}</Text>
                  {isActive && <View style={tb.activeDot} />}
                </>
              )}
            </Animated.View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const tb = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderTopWidth: 1, borderTopColor: Colors.border,
    paddingTop: 10, width: SW,
    shadowColor: '#000', shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06, shadowRadius: 12, elevation: 12,
  },
  tab:              { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabContent:       { alignItems: 'center', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 12, minWidth: 52 },
  activeTabContent: { backgroundColor: Colors.primary + '15' },
  icon:             { fontSize: 22 },
  label:            { fontSize: 10, marginTop: 3, color: Colors.inactive, fontWeight: '500' },
  activeLabel:      { color: Colors.primary, fontWeight: '700' },
  activeDot:        { width: 4, height: 4, borderRadius: 2, backgroundColor: Colors.primary, marginTop: 3 },
  addButton: {
    width: 48, height: 48, borderRadius: 24, backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center', marginBottom: 4,
    shadowColor: Colors.primary, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35, shadowRadius: 8, elevation: 6,
  },
  addIcon: { fontSize: 20 },
});

// ─── History Row  (matches reference exactly) ────────────────────────────────

function HistoryRow({ item, delay, isLast }: { item: HistoryItem; delay: number; isLast: boolean }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, { toValue: 1, duration: 320, delay, useNativeDriver: true }).start();
  }, []);

  const isCredit = item.isCredit || item.amount?.startsWith('+');

  return (
    <Animated.View style={[
      hr.wrap,
      !isLast && hr.withBorder,
      { opacity: anim, transform: [{ translateY: anim.interpolate({ inputRange:[0,1], outputRange:[8,0] }) }] },
    ]}>
      <TouchableOpacity style={hr.row} activeOpacity={0.6}>

        {/* ── Circular avatar — exactly like reference ── */}
        <View style={[hr.avatar, { backgroundColor: item.avatarBg }]}>
          <Text style={hr.avatarText}>{item.avatar}</Text>
        </View>

        {/* ── Title + subtitle ── */}
        <View style={hr.middle}>
          <Text style={hr.title} numberOfLines={1}>{item.title}</Text>
          <Text style={hr.subtitle} numberOfLines={1}>{item.subtitle}</Text>
        </View>

        {/* ── Amount + date ── */}
        <View style={hr.right}>
          <Text style={[hr.amount, isCredit && hr.amountCredit]}>{item.amount}</Text>
          <Text style={hr.date}>{item.date}</Text>
        </View>

      </TouchableOpacity>
    </Animated.View>
  );
}

const hr = StyleSheet.create({
  wrap:         { backgroundColor: Colors.surface },
  withBorder:   { borderBottomWidth: 1, borderBottomColor: Colors.border },
  row:          { flexDirection: 'row', alignItems: 'center', paddingVertical: 13, paddingHorizontal: 20, gap: 14 },

  // Circle avatar exactly as in reference
  avatar: {
    width: 46, height: 46, borderRadius: 23,
    alignItems: 'center', justifyContent: 'center',
  },
  avatarText: {
    fontSize: 13, fontFamily: FontFamily.bold, color: Colors.white,
  },

  // Left text block
  middle:   { flex: 1 },
  title:    { fontSize: 14, fontFamily: FontFamily.semiBold, color: Colors.textPrimary, marginBottom: 3 },
  subtitle: { fontSize: 12, fontFamily: FontFamily.regular,  color: Colors.textSecondary },

  // Right text block
  right:        { alignItems: 'flex-end', gap: 3 },
  amount:       { fontSize: 14, fontFamily: FontFamily.bold,    color: Colors.textPrimary },
  amountCredit: { color: Colors.green },
  date:         { fontSize: 12, fontFamily: FontFamily.regular,  color: Colors.textSecondary },
});

// ─── Section Group ────────────────────────────────────────────────────────────

function SectionGroup({ title, items, baseDelay }: { title: string; items: HistoryItem[]; baseDelay: number }) {
  if (items.length === 0) return null;
  return (
    <View style={sg.wrap}>
      {/* Section label — exactly "Today" / "This week" as in reference */}
      <Text style={sg.label}>{title}</Text>
      {/* White card block containing all rows */}
      <View style={sg.card}>
        {items.map((item, i) => (
          <HistoryRow
            key={item.id}
            item={item}
            delay={baseDelay + i * 55}
            isLast={i === items.length - 1}
          />
        ))}
      </View>
    </View>
  );
}

const sg = StyleSheet.create({
  wrap: { marginBottom: 6 },
  label: {
    fontSize: 12, fontFamily: FontFamily.semiBold,
    color: Colors.textSecondary,
    marginHorizontal: 20, marginBottom: 6, marginTop: 18,
  },
  card: {
    marginHorizontal: 16,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    // subtle shadow like reference cards
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
  },
});

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');

  const headerAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(headerAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  }, []);

  // Live search filter
  const filterItems = (items: HistoryItem[]) => {
    if (!search.trim()) return items;
    const q = search.toLowerCase();
    return items.filter(
      i => i.title.toLowerCase().includes(q) || i.subtitle.toLowerCase().includes(q),
    );
  };

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.surface} />

      {/* ── Header — matches reference exactly ── */}
      <Animated.View style={[s.header, { opacity: headerAnim }]}>

        {/* "History ▾" title + filter icon */}
        <View style={s.titleRow}>
          <View style={s.titleLeft}>
            <Text style={s.title}>History</Text>
            <Text style={s.titleCaret}> ▾</Text>
          </View>
          <TouchableOpacity style={s.filterBtn}>
            {/* Funnel icon as in reference */}
            <Text style={s.filterIcon}>⚗️</Text>
          </TouchableOpacity>
        </View>

        {/* Search bar — same rounded style as reference */}
        <View style={s.searchBar}>
          <Text style={s.searchIconText}>🔍</Text>
          <TextInput
            style={s.searchInput}
            placeholder="Search"
            placeholderTextColor={Colors.inactive}
            value={search}
            onChangeText={setSearch}
          />
          <TouchableOpacity>
            <Text style={s.micIcon}>🎙</Text>
          </TouchableOpacity>
        </View>

      </Animated.View>

      {/* ── List ── */}
      <ScrollView
        style={s.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.scrollContent}
      >
        <SectionGroup title="Today"      items={filterItems(TODAY_ITEMS)}      baseDelay={80}  />
        <SectionGroup title="This week"  items={filterItems(THIS_WEEK_ITEMS)}  baseDelay={300} />
        <SectionGroup title="This month" items={filterItems(THIS_MONTH_ITEMS)} baseDelay={520} />

        {/* Empty state */}
        {filterItems(TODAY_ITEMS).length === 0 &&
         filterItems(THIS_WEEK_ITEMS).length === 0 &&
         filterItems(THIS_MONTH_ITEMS).length === 0 && (
          <View style={s.empty}>
            <Text style={s.emptyIcon}>🔍</Text>
            <Text style={s.emptyTitle}>No records found</Text>
            <Text style={s.emptySub}>Try a different search term</Text>
          </View>
        )}

        <View style={{ height: 28 }} />
      </ScrollView>

      <BottomTabBar />
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  root:          { flex: 1, backgroundColor: Colors.background },
  scroll:        { flex: 1 },
  scrollContent: { paddingBottom: 12 },

  // Header — pure white, same as reference
  header: {
    backgroundColor: Colors.surface,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
  },

  // "History ▾" row
  titleRow: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginBottom: 16,
  },
  titleLeft: { flexDirection: 'row', alignItems: 'center' },
  title: {
    fontSize: 28, fontFamily: FontFamily.bold,
    color: Colors.textPrimary, letterSpacing: -0.5,
  },
  titleCaret: {
    fontSize: 16, color: Colors.textSecondary, marginTop: 6,
  },

  // Filter button top-right (funnel icon in reference)
  filterBtn: {
    width: 36, height: 36, borderRadius: 8,
    alignItems: 'center', justifyContent: 'center',
  },
  filterIcon: { fontSize: 20, color: Colors.primary },

  // Search bar — rounded pill, exactly like reference
  searchBar: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: 12,
    borderWidth: 1, borderColor: Colors.border,
    paddingHorizontal: 14, height: 44, gap: 8,
  },
  searchIconText: { fontSize: 15, color: Colors.inactive },
  searchInput: {
    flex: 1, fontSize: 15,
    fontFamily: FontFamily.regular, color: Colors.textPrimary,
  },
  micIcon: { fontSize: 16, color: Colors.inactive },

  // Empty state
  empty:     { alignItems: 'center', paddingTop: 80 },
  emptyIcon: { fontSize: 44, marginBottom: 12 },
  emptyTitle:{ fontSize: 16, fontFamily: FontFamily.semiBold, color: Colors.textPrimary, marginBottom: 4 },
  emptySub:  { fontSize: 13, fontFamily: FontFamily.regular,  color: Colors.textSecondary },
});
