// app/(tabs)/schedule.tsx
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
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, usePathname } from 'expo-router';

const Colors = {
  primary:       '#E2852E',
  secondary:     '#F5C857',
  accent:        '#8AB6C3',
  background:    '#FAFAFA',
  surface:       '#FFFFFF',
  textPrimary:   '#1A1A1A',
  textSecondary: '#5F5F5F',
  border:        '#EBEBEB',
  white:         '#FFFFFF',
  inactive:      '#AAAAAA',
};

const FontFamily = {
  regular:  'SourceSans3_400Regular',
  semiBold: 'SourceSans3_600SemiBold',
  bold:     'SourceSans3_700Bold',
};

const { width: SW } = Dimensions.get('window');

const WEEK_DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

const generateWeek = () => {
  const today = new Date();
  const day   = today.getDay();
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - day + i);
    return { date: d.getDate(), dayIndex: i, isToday: i === day };
  });
};

type ScheduleItem = {
  id: string;
  status: 'active' | 'other' | 'cancelled';
  title: string;
  time: string;
  subtitle?: string;
  location?: string;
  avatars?: string[];
  extra?: string;
};

const SCHEDULE: ScheduleItem[] = [
  { id: '1', status: 'active',    title: 'OPD Rounds',                    time: '8:00 - 9:30',   subtitle: 'Dr. Alan Matthew', location: 'Ward 3, Floor B',  avatars: ['RK', 'MS', 'AP'], extra: '+12' },
  { id: '2', status: 'other',     title: 'Lunchbreak',                    time: '12:00 - 13:00', subtitle: 'Meet at Cafeteria' },
  { id: '3', status: 'active',    title: 'Appendectomy — Meena Sharma',   time: '14:00 - 15:30', subtitle: 'Dr. Alan Matthew', location: 'OT Block 2',       avatars: ['MS', 'DT'],       extra: '+3' },
  { id: '4', status: 'cancelled', title: 'Staff Review Meeting',          time: '16:00 - 17:00', subtitle: 'Conference Room A' },
];

const TABS = [
  { label: 'Home',     route: '/home',     icon: '🏠' },
  { label: 'History',  route: '/history',  icon: '📋' },
  { label: 'Add',      route: '/add',      icon: '➕' },
  { label: 'Schedule', route: '/schedule', icon: '📅' },
  { label: 'Profile',  route: '/profile',  icon: '👤' },
];

const STATUS_CONFIG = {
  active:    { label: 'Active',    bg: '#E8F5E9', color: '#388E3C', icon: '✓' },
  other:     { label: 'Other',     bg: '#FFF8E1', color: '#F59F00', icon: '★' },
  cancelled: { label: 'Cancelled', bg: '#FFEBEE', color: '#D32F2F', icon: '✕' },
};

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
          (tab.route === '/home' && (pathname === '/home' || pathname === '/'));

        return (
          <TouchableOpacity
            key={tab.route}
            onPress={() => handlePress(tab.route, index)}
            style={tb.tab}
            activeOpacity={0.8}
          >
            <Animated.View
              style={[
                tb.tabContent,
                isActive && tb.activeTabContent,
                { transform: [{ scale: animatedValues[index] }] },
              ]}
            >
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
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 10,
    width: SW,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 12,
  },
  tab:              { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabContent:       { alignItems: 'center', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 12, minWidth: 52 },
  activeTabContent: { backgroundColor: Colors.primary + '15' },
  icon:             { fontSize: 22 },
  label:            { fontSize: 10, marginTop: 3, color: Colors.inactive, fontWeight: '500' },
  activeLabel:      { color: Colors.primary, fontWeight: '700' },
  activeDot:        { width: 4, height: 4, borderRadius: 2, backgroundColor: Colors.primary, marginTop: 3 },
  addButton: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 4,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35, shadowRadius: 8, elevation: 6,
  },
  addIcon: { fontSize: 20 },
});

// ─── Avatar Group ─────────────────────────────────────────────────────────────

function AvatarGroup({ labels }: { labels: string[] }) {
  return (
    <View style={av.row}>
      {labels.map((lbl, i) => (
        <View key={i} style={[av.circle, { marginLeft: i === 0 ? 0 : -8, zIndex: labels.length - i }]}>
          <Text style={av.text}>{lbl}</Text>
        </View>
      ))}
    </View>
  );
}

const av = StyleSheet.create({
  row:    { flexDirection: 'row', alignItems: 'center' },
  circle: { width: 26, height: 26, borderRadius: 13, backgroundColor: Colors.primary, borderWidth: 2, borderColor: Colors.white, alignItems: 'center', justifyContent: 'center' },
  text:   { fontSize: 8, fontFamily: FontFamily.semiBold, color: Colors.white },
});

// ─── Schedule Card ────────────────────────────────────────────────────────────

function ScheduleCard({ item, delay }: { item: ScheduleItem; delay: number }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, { toValue: 1, duration: 400, delay, useNativeDriver: true }).start();
  }, []);

  const cfg = STATUS_CONFIG[item.status];

  return (
    <Animated.View style={[
      card.wrap,
      {
        opacity: anim,
        transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) }],
      },
    ]}>
      <View style={card.topRow}>
        <View style={[card.badge, { backgroundColor: cfg.bg }]}>
          <Text style={[card.badgeIcon, { color: cfg.color }]}>{cfg.icon}</Text>
          <Text style={[card.badgeText, { color: cfg.color }]}>{cfg.label}</Text>
        </View>
        <TouchableOpacity style={card.menuBtn}>
          <Text style={card.menuDots}>•••</Text>
        </TouchableOpacity>
      </View>

      <View style={card.titleRow}>
        <Text style={[card.title, item.status === 'cancelled' && card.titleCancelled]} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={card.time}>{item.time}</Text>
      </View>

      {item.subtitle && (
        <View style={card.infoRow}>
          <Text style={card.infoIcon}>👤</Text>
          <Text style={card.infoText}>{item.subtitle}</Text>
        </View>
      )}
      {item.location && (
        <View style={card.infoRow}>
          <Text style={card.infoIcon}>📍</Text>
          <Text style={card.infoText}>{item.location}</Text>
        </View>
      )}

      {item.avatars && (
        <View style={card.avatarRow}>
          <AvatarGroup labels={item.avatars} />
          {item.extra && (
            <View style={card.extraBadge}>
              <Text style={card.extraText}>{item.extra}</Text>
            </View>
          )}
        </View>
      )}
    </Animated.View>
  );
}

const card = StyleSheet.create({
  wrap: {
    backgroundColor: Colors.surface, borderRadius: 16, padding: 16,
    marginHorizontal: 20, marginBottom: 12,
    borderWidth: 1, borderColor: Colors.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  topRow:          { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  badge:           { flexDirection: 'row', alignItems: 'center', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999 },
  badgeIcon:       { fontSize: 11, marginRight: 4, fontWeight: '700' },
  badgeText:       { fontSize: 11, fontFamily: FontFamily.semiBold },
  menuBtn:         { padding: 4 },
  menuDots:        { fontSize: 13, color: Colors.textSecondary, letterSpacing: 1 },
  titleRow:        { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  title:           { fontSize: 15, fontFamily: FontFamily.bold, color: Colors.textPrimary, flex: 1, marginRight: 8 },
  titleCancelled:  { textDecorationLine: 'line-through', color: Colors.textSecondary },
  time:            { fontSize: 13, fontFamily: FontFamily.semiBold, color: Colors.textSecondary },
  infoRow:         { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  infoIcon:        { fontSize: 11, marginRight: 6 },
  infoText:        { fontSize: 12, fontFamily: FontFamily.regular, color: Colors.textSecondary },
  avatarRow:       { flexDirection: 'row', alignItems: 'center', marginTop: 10, gap: 8 },
  extraBadge:      { backgroundColor: Colors.border, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999 },
  extraText:       { fontSize: 11, fontFamily: FontFamily.semiBold, color: Colors.textSecondary },
});

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function ScheduleScreen() {
  const insets     = useSafeAreaInsets();
  const week       = generateWeek();
  const todayIdx   = new Date().getDay();
  const [selectedDay, setSelectedDay] = useState(todayIdx);

  const headerAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(headerAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  }, []);

  const monthLabel = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long' });

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <Animated.View style={[s.header, { opacity: headerAnim }]}>
        <View style={s.topRow}>
          <View>
            <Text style={s.screenTitle}>Schedule</Text>
            <Text style={s.dateLabel}>{monthLabel}</Text>
          </View>
          <TouchableOpacity style={s.calBtn}>
            <Text style={s.calIcon}>🗓</Text>
          </TouchableOpacity>
        </View>

        <View style={s.weekRow}>
          {WEEK_DAYS.map((d, i) => (
            <TouchableOpacity key={i} style={s.dayCol} onPress={() => setSelectedDay(i)} activeOpacity={0.7}>
              <Text style={[s.dayName, selectedDay === i && s.dayNameActive]}>{d}</Text>
              <View style={[s.dayCircle, selectedDay === i && s.dayCircleActive]}>
                <Text style={[s.dayNum, selectedDay === i && s.dayNumActive]}>{week[i].date}</Text>
              </View>
              {i === todayIdx && <View style={s.eventDot} />}
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>

      <ScrollView style={s.scroll} contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        {SCHEDULE.map((item, i) => (
          <ScheduleCard key={item.id} item={item} delay={150 + i * 80} />
        ))}
        <View style={{ height: 24 }} />
      </ScrollView>

      <BottomTabBar />
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  root:          { flex: 1, backgroundColor: Colors.background },
  scroll:        { flex: 1 },
  scrollContent: { paddingTop: 16 },

  header: {
    backgroundColor: Colors.white,
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04, shadowRadius: 8, elevation: 3,
  },
  topRow:      { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
  screenTitle: { fontSize: 26, fontFamily: FontFamily.bold,    color: Colors.textPrimary },
  dateLabel:   { fontSize: 13, fontFamily: FontFamily.regular, color: Colors.textSecondary, marginTop: 2 },
  calBtn:      { width: 38, height: 38, borderRadius: 10, backgroundColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  calIcon:     { fontSize: 18 },

  weekRow:         { flexDirection: 'row', justifyContent: 'space-between' },
  dayCol:          { alignItems: 'center', flex: 1 },
  dayName:         { fontSize: 11, fontFamily: FontFamily.regular, color: Colors.textSecondary, marginBottom: 6 },
  dayNameActive:   { color: Colors.primary, fontFamily: FontFamily.semiBold },
  dayCircle:       { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  dayCircleActive: { backgroundColor: Colors.primary },
  dayNum:          { fontSize: 14, fontFamily: FontFamily.semiBold, color: Colors.textPrimary },
  dayNumActive:    { color: Colors.white },
  eventDot:        { width: 5, height: 5, borderRadius: 3, backgroundColor: Colors.primary, marginTop: 4 },
});