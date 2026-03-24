// app/(tabs)/profile.tsx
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
  Switch,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, usePathname } from 'expo-router';

// ─── Theme ────────────────────────────────────────────────────────────────────

const Colors = {
  primary:       '#E2852E',
  secondary:     '#F5C857',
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

// ─── Menu Row ─────────────────────────────────────────────────────────────────

type MenuRowProps = {
  icon: string;
  iconBg: string;
  label: string;
  hasArrow?: boolean;
  hasToggle?: boolean;
  toggleValue?: boolean;
  onToggle?: (val: boolean) => void;
  delay: number;
};

function MenuRow({ icon, iconBg, label, hasArrow = true, hasToggle = false, toggleValue, onToggle, delay }: MenuRowProps) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, { toValue: 1, duration: 350, delay, useNativeDriver: true }).start();
  }, []);

  return (
    <Animated.View style={[
      mr.wrap,
      {
        opacity: anim,
        transform: [{ translateX: anim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }],
      },
    ]}>
      <TouchableOpacity style={mr.row} activeOpacity={0.7}>
        <View style={[mr.iconCircle, { backgroundColor: iconBg }]}>
          <Text style={mr.iconText}>{icon}</Text>
        </View>
        <Text style={mr.label}>{label}</Text>
        <View style={mr.right}>
          {hasToggle && (
            <Switch
              value={toggleValue}
              onValueChange={onToggle}
              trackColor={{ false: Colors.border, true: Colors.primary }}
              thumbColor={Colors.white}
              style={{ transform: [{ scaleX: 0.85 }, { scaleY: 0.85 }] }}
            />
          )}
          {hasArrow && (
            <Text style={mr.arrow}>›</Text>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const mr = StyleSheet.create({
  wrap: {
    backgroundColor: Colors.surface,
    marginHorizontal: 20,
    marginBottom: 2,
    borderRadius: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 14,
  },
  iconCircle: {
    width: 38, height: 38, borderRadius: 19,
    alignItems: 'center', justifyContent: 'center',
  },
  iconText: { fontSize: 17 },
  label:    { flex: 1, fontSize: 14, fontFamily: FontFamily.semiBold, color: Colors.textPrimary },
  right:    { alignItems: 'center', justifyContent: 'center' },
  arrow:    { fontSize: 22, color: Colors.textSecondary, fontWeight: '300' },
});

// ─── Section Header ───────────────────────────────────────────────────────────

function SectionLabel({ title }: { title: string }) {
  return (
    <Text style={sl.text}>{title}</Text>
  );
}

const sl = StyleSheet.create({
  text: {
    fontSize: 13,
    fontFamily: FontFamily.bold,
    color: Colors.textSecondary,
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
});

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const [notificationsOn, setNotificationsOn] = useState(true);

  const headerAnim  = useRef(new Animated.Value(0)).current;
  const avatarScale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(headerAnim,  { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.spring(avatarScale, { toValue: 1, tension: 60, friction: 7, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      {/* ── Header Banner ── */}
      <Animated.View style={[s.banner, { opacity: headerAnim }]}>
        <View style={s.bannerBlob1} />
        <View style={s.bannerBlob2} />

        {/* Top nav row */}
        <View style={s.bannerTopRow}>
          <TouchableOpacity style={s.navBtn}>
            <Text style={s.navBtnText}>‹</Text>
          </TouchableOpacity>
          <Text style={s.bannerTitle}></Text>
          <TouchableOpacity style={s.navBtn}>
            <Text style={s.navBtnText}>✎</Text>
          </TouchableOpacity>
        </View>

        {/* Avatar */}
        <Animated.View style={[s.avatarWrap, { transform: [{ scale: avatarScale }] }]}>
          <View style={s.avatarCircle}>
            <Text style={s.avatarEmoji}>👨‍⚕️</Text>
          </View>
          <View style={s.onlineDot} />
        </Animated.View>

        {/* Name + location */}
        <Text style={s.name}>Dr. Alan Matthew</Text>
        <View style={s.locationRow}>
          <Text style={s.locationIcon}>📍</Text>
          <Text style={s.locationText}>Chennai, India</Text>
        </View>

        {/* Stats row */}
        <View style={s.statsRow}>
          {[
            { label: 'Patients', value: '1.2k' },
            { label: 'Experience', value: '8 yrs' },
            { label: 'Reviews', value: '4.9★' },
          ].map((st, i) => (
            <View key={i} style={[s.statItem, i === 1 && s.statItemMiddle]}>
              <Text style={s.statValue}>{st.value}</Text>
              <Text style={s.statLabel}>{st.label}</Text>
            </View>
          ))}
        </View>
      </Animated.View>

      {/* ── Scrollable Menu ── */}
      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Account */}
        <SectionLabel title="Account" />
        <View style={s.menuCard}>
          <MenuRow icon="👤" iconBg="#FFF3E0" label="Personal Data"    delay={100} />
          <View style={s.divider} />
          <MenuRow icon="🏥" iconBg="#E3F2FD" label="Medical Records"  delay={150} />
          <View style={s.divider} />
          <MenuRow icon="📄" iconBg="#F3E5F5" label="Documents"        delay={200} />
        </View>

        {/* Notification */}
        <SectionLabel title="Notification" />
        <View style={s.menuCard}>
          <MenuRow
            icon="🔔"
            iconBg="#FFF8E1"
            label="Push Notifications"
            hasArrow={false}
            hasToggle
            toggleValue={notificationsOn}
            onToggle={setNotificationsOn}
            delay={250}
          />
          <View style={s.divider} />
          <MenuRow icon="💬" iconBg="#E8F5E9" label="Contact Us"     delay={300} />
          <View style={s.divider} />
          <MenuRow icon="🔒" iconBg="#FCE4EC" label="Privacy Policy" delay={350} />
          <View style={s.divider} />
          <MenuRow icon="⚙️" iconBg="#F3E5F5" label="Settings"       delay={400} />
        </View>

        {/* Logout */}
        <TouchableOpacity style={s.logoutBtn} activeOpacity={0.8}>
          <Text style={s.logoutIcon}>🚪</Text>
          <Text style={s.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <View style={{ height: 24 }} />
      </ScrollView>

      {/* ── Bottom Tab Bar ── */}
      <BottomTabBar />
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const BANNER_HEIGHT = 280;

const s = StyleSheet.create({
  root:          { flex: 1, backgroundColor: Colors.background },
  scroll:        { flex: 1 },
  scrollContent: { paddingTop: 16, paddingBottom: 16 },

  // Banner
  banner: {
    height: BANNER_HEIGHT,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 24,
    overflow: 'hidden',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  bannerBlob1: {
    position: 'absolute', top: -40, right: -40,
    width: 150, height: 150, borderRadius: 75,
    backgroundColor: Colors.secondary + '40',
  },
  bannerBlob2: {
    position: 'absolute', bottom: 20, left: -30,
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: Colors.white + '15',
  },

  bannerTopRow: {
    position: 'absolute',
    top: 16, left: 20, right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navBtn:     { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.white + '25', alignItems: 'center', justifyContent: 'center' },
  navBtnText: { fontSize: 20, color: Colors.white, fontWeight: '300' },
  bannerTitle:{ fontSize: 17, fontFamily: FontFamily.semiBold, color: Colors.white },

  avatarWrap: { position: 'relative', marginBottom: 12 },
  avatarCircle: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: Colors.white,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 3, borderColor: Colors.secondary,
  },
  avatarEmoji: { fontSize: 44 },
  onlineDot: {
    position: 'absolute', bottom: 2, right: 2,
    width: 14, height: 14, borderRadius: 7,
    backgroundColor: '#4CAF50',
    borderWidth: 2, borderColor: Colors.white,
  },

  name:         { fontSize: 20, fontFamily: FontFamily.bold, color: Colors.white, marginBottom: 4 },
  locationRow:  { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 16 },
  locationIcon: { fontSize: 12 },
  locationText: { fontSize: 12, fontFamily: FontFamily.regular, color: Colors.white + 'CC' },

  statsRow: {
    flexDirection: 'row',
    backgroundColor: Colors.white + '20',
    borderRadius: 16,
    marginHorizontal: 24,
    paddingVertical: 12,
    width: SW - 48,
  },
  statItem: {
    flex: 1, alignItems: 'center',
  },
  statItemMiddle: {
    borderLeftWidth: 1,  borderRightWidth: 1,
    borderColor: Colors.white + '30',
  },
  statValue: { fontSize: 16, fontFamily: FontFamily.bold,    color: Colors.white },
  statLabel: { fontSize: 11, fontFamily: FontFamily.regular, color: Colors.white + 'BB', marginTop: 2 },

  // Menu card groups
  menuCard: {
    backgroundColor: Colors.surface,
    marginHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginLeft: 68,
  },

  // Logout
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginHorizontal: 20,
    marginTop: 24,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#FFCDD2',
    backgroundColor: '#FFF5F5',
  },
  logoutIcon: { fontSize: 18 },
  logoutText: { fontSize: 15, fontFamily: FontFamily.semiBold, color: '#D32F2F' },
});