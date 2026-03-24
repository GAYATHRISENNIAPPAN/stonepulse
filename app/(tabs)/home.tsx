// app/(tabs)/index.tsx
import React, { useRef, useEffect } from 'react';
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
  background:    '#FFEE91',
  surface:       '#F5C857',
  textPrimary:   '#1A1A1A',
  textSecondary: '#5F5F5F',
  border:        '#E2852E',
  white:         '#FFFFFF',
  inactive:      '#AAAAAA',
};

const FontFamily = {
  regular:  'SourceSans3_400Regular',
  semiBold: 'SourceSans3_600SemiBold',
  bold:     'SourceSans3_700Bold',
};

const TASKS = [
  { id: '1', type: 'OPD',     typeColor: Colors.accent,   patientName: 'Ravi Kumar',   detail: 'General Checkup',    time: '8:00 AM – 8:30 AM',  avatars: ['RK'] },
  { id: '2', type: 'SURGERY', typeColor: Colors.primary,  patientName: 'Meena Sharma', detail: 'Appendectomy',        time: '9:00 AM – 10:30 AM', avatars: ['MS', 'DT', '+2'] },
  { id: '3', type: 'LAB',     typeColor: Colors.secondary,patientName: 'Arjun Patel',  detail: 'Blood Panel Results', time: '11:00 AM – 11:20 AM',avatars: ['AP'] },
];

const EXPIRING_DOCS = [
  { id: '1', docType: 'Registration', name: 'Medical License',    validTill: 'May 14, 2026', daysLeft: 52 },
  { id: '2', docType: 'Insurance',    name: 'Malpractice Policy', validTill: 'Jun 01, 2026', daysLeft: 70 },
];

const STATS = [
  { label: 'Patients Today', value: '24', icon: '👤' },
  { label: 'Appointments',   value: '08', icon: '📅' },
  { label: 'Surgeries',      value: '03', icon: '🏥' },
  { label: 'Discharges',     value: '06', icon: '✅' },
];

const TABS = [
  { label: 'Home',     route: '/home',          icon: '🏠' },
  { label: 'History',  route: '/history',   icon: '📋' },
  { label: 'Add',      route: '/add',       icon: '➕' },
  { label: 'Schedule', route: '/schedule',  icon: '📅' },
  { label: 'Profile',  route: '/profile',   icon: '👤' },
];

const { width: SW } = Dimensions.get('window');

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
          (tab.route === '/' && (pathname === '' || pathname === ''));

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
    borderTopColor: '#F0F0F0',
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

// ─── Sub Components ───────────────────────────────────────────────────────────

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
  circle: {
    width: 30, height: 30, borderRadius: 15,
    backgroundColor: Colors.primary,
    borderWidth: 2, borderColor: Colors.white,
    alignItems: 'center', justifyContent: 'center',
  },
  text: { fontSize: 9, fontFamily: FontFamily.semiBold, color: Colors.white },
});

function TaskCard({ task, delay }: { task: typeof TASKS[0]; delay: number }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, { toValue: 1, duration: 400, delay, useNativeDriver: true }).start();
  }, []);

  return (
    <Animated.View style={[
      tc.card,
      {
        opacity: anim,
        transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }],
      },
    ]}>
      <View style={[tc.badge, { backgroundColor: task.typeColor + '22' }]}>
        <View style={[tc.dot, { backgroundColor: task.typeColor }]} />
        <Text style={[tc.badgeText, { color: task.typeColor }]}>{task.type}</Text>
      </View>
      <Text style={tc.name} numberOfLines={2}>{task.patientName}</Text>
      <Text style={tc.detail} numberOfLines={1}>{task.detail}</Text>
      <View style={tc.timeRow}>
        <Text style={tc.clock}>⏱</Text>
        <Text style={tc.time}>{task.time}</Text>
      </View>
      <AvatarGroup labels={task.avatars} />
    </Animated.View>
  );
}

const tc = StyleSheet.create({
  card: {
    width: SW * 0.52,
    backgroundColor: Colors.white,
    borderRadius: 16, padding: 16, marginRight: 14,
    borderWidth: 1, borderColor: Colors.secondary + '80',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12, shadowRadius: 8, elevation: 4,
  },
  badge:     { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', paddingVertical: 3, paddingHorizontal: 8, borderRadius: 999, marginBottom: 10 },
  dot:       { width: 6, height: 6, borderRadius: 3, marginRight: 5 },
  badgeText: { fontSize: 10, fontFamily: FontFamily.semiBold, letterSpacing: 0.5 },
  name:      { fontSize: 15, fontFamily: FontFamily.bold,    color: Colors.textPrimary, marginBottom: 2 },
  detail:    { fontSize: 12, fontFamily: FontFamily.regular, color: Colors.textSecondary, marginBottom: 8 },
  timeRow:   { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  clock:     { fontSize: 11, marginRight: 4 },
  time:      { fontSize: 11, fontFamily: FontFamily.regular, color: Colors.textSecondary },
});

function StatCard({ stat, delay }: { stat: typeof STATS[0]; delay: number }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, { toValue: 1, duration: 350, delay, useNativeDriver: true }).start();
  }, []);

  return (
    <Animated.View style={[
      sc.card,
      { opacity: anim, transform: [{ scale: anim.interpolate({ inputRange: [0, 1], outputRange: [0.85, 1] }) }] },
    ]}>
      <Text style={sc.icon}>{stat.icon}</Text>
      <Text style={sc.value}>{stat.value}</Text>
      <Text style={sc.label}>{stat.label}</Text>
    </Animated.View>
  );
}

const sc = StyleSheet.create({
  card: {
    width: (SW - 48 - 30) / 4,
    backgroundColor: Colors.white,
    borderRadius: 14, paddingVertical: 14, alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 6, elevation: 3,
  },
  icon:  { fontSize: 20, marginBottom: 6 },
  value: { fontSize: 20, fontFamily: FontFamily.bold, color: Colors.primary },
  label: { fontSize: 9, fontFamily: FontFamily.regular, color: Colors.textSecondary, textAlign: 'center', marginTop: 2 },
});

function DocRow({ doc, delay }: { doc: typeof EXPIRING_DOCS[0]; delay: number }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, { toValue: 1, duration: 400, delay, useNativeDriver: true }).start();
  }, []);
  const urgent = doc.daysLeft < 60;

  return (
    <Animated.View style={[
      s.docRow,
      { opacity: anim, transform: [{ translateX: anim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] },
    ]}>
      <View style={s.docLeft}>
        <Text style={s.docType}>Document Type</Text>
        <Text style={s.docName}>{doc.docType}</Text>
        <Text style={s.docSub}>Valid Till</Text>
        <Text style={s.docDate}>{doc.validTill}</Text>
      </View>
      <View style={s.docDivider} />
      <View style={s.docRight}>
        <Text style={s.docType}>Description</Text>
        <Text style={s.docName}>{doc.name}</Text>
        <Text style={s.docSub}>Expires in</Text>
        <View style={[s.daysChip, urgent && s.daysChipUrgent]}>
          <Text style={[s.daysText, urgent && s.daysTextUrgent]}>{doc.daysLeft} days</Text>
        </View>
      </View>
    </Animated.View>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const headerAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(headerAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <Animated.View style={[
        s.header,
        {
          opacity: headerAnim,
          transform: [{ translateY: headerAnim.interpolate({ inputRange: [0, 1], outputRange: [-20, 0] }) }],
        },
      ]}>
        <View style={s.blob1} />
        <View style={s.blob2} />
        <View style={s.topRow}>
          <TouchableOpacity>
            <View style={s.avatarBig}><Text style={s.avatarBigText}>DR</Text></View>
          </TouchableOpacity>
          <Text style={s.headerTitle}>Dashboard</Text>
          <TouchableOpacity style={s.menuBtn}>
            <View style={s.menuLine} />
            <View style={[s.menuLine, { width: 14 }]} />
            <View style={[s.menuLine, { width: 10 }]} />
          </TouchableOpacity>
        </View>
        <Text style={s.greetingSmall}>{greeting}!</Text>
        <Text style={s.greetingName}>Dr. Alan Matthew</Text>
      </Animated.View>

      <ScrollView style={s.scroll} contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={s.statsRow}>
          {STATS.map((st, i) => <StatCard key={st.label} stat={st} delay={200 + i * 60} />)}
        </View>

        <View style={s.sectionHeader}>
          <View style={s.sectionLeft}>
            <Text style={s.sectionTitle}>Today's Tasks</Text>
            <View style={s.countBadge}>
              <Text style={s.countBadgeText}>{TASKS.length.toString().padStart(2, '0')}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => router.push('/history' as any)}>
            <Text style={s.seeAll}>SEE ALL</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.tasksScroll}>
          {TASKS.map((task, i) => <TaskCard key={task.id} task={task} delay={300 + i * 80} />)}
        </ScrollView>

        <View style={[s.sectionHeader, { marginTop: 24 }]}>
          <View style={s.sectionLeft}>
            <Text style={s.sectionTitle}>Expiring Docs</Text>
            <View style={[s.countBadge, { backgroundColor: Colors.primary }]}>
              <Text style={[s.countBadgeText, { color: Colors.white }]}>
                {EXPIRING_DOCS.length.toString().padStart(2, '0')}
              </Text>
            </View>
          </View>
          <TouchableOpacity><Text style={s.seeAll}>SEE ALL</Text></TouchableOpacity>
        </View>

        {EXPIRING_DOCS.map((doc, i) => <DocRow key={doc.id} doc={doc} delay={500 + i * 80} />)}

        <Text style={[s.sectionTitle, { marginTop: 24, marginBottom: 12, paddingHorizontal: 24 }]}>
          Quick Actions
        </Text>
        <View style={s.actionsGrid}>
          {[
            { label: 'New Patient',   icon: '➕', color: Colors.accent        },
            { label: 'Admit Patient', icon: '🏥', color: Colors.primary       },
            { label: 'Lab Reports',   icon: '🧪', color: Colors.secondary     },
            { label: 'Billing',       icon: '💳', color: Colors.textSecondary },
          ].map((action) => (
            <TouchableOpacity key={action.label} style={s.actionCard} activeOpacity={0.75}>
              <View style={[s.actionIcon, { backgroundColor: action.color + '20' }]}>
                <Text style={s.actionEmoji}>{action.icon}</Text>
              </View>
              <Text style={s.actionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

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
  scrollContent: { paddingTop: 20 },

  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24, paddingTop: 16, paddingBottom: 28,
    borderBottomLeftRadius: 28, borderBottomRightRadius: 28,
    overflow: 'hidden',
  },
  blob1: { position: 'absolute', top: -30, right: -30, width: 120, height: 120, borderRadius: 60, backgroundColor: Colors.secondary + '40' },
  blob2: { position: 'absolute', bottom: -20, left: 60, width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.background + '30' },
  topRow:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  avatarBig:     { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.secondary, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: Colors.white + '60' },
  avatarBigText: { fontSize: 14, fontFamily: FontFamily.bold, color: Colors.primary },
  headerTitle:   { fontSize: 17, fontFamily: FontFamily.semiBold, color: Colors.white },
  menuBtn:       { gap: 4, alignItems: 'flex-end' },
  menuLine:      { width: 20, height: 2.5, backgroundColor: Colors.white, borderRadius: 2 },
  greetingSmall: { fontSize: 13, fontFamily: FontFamily.regular, color: Colors.white + 'CC' },
  greetingName:  { fontSize: 24, fontFamily: FontFamily.bold,    color: Colors.white, marginTop: 2 },

  statsRow:       { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, marginBottom: 24 },
  sectionHeader:  { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, marginBottom: 14 },
  sectionLeft:    { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sectionTitle:   { fontSize: 16, fontFamily: FontFamily.bold, color: Colors.textPrimary },
  countBadge:     { backgroundColor: Colors.secondary, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999 },
  countBadgeText: { fontSize: 11, fontFamily: FontFamily.semiBold, color: Colors.textPrimary },
  seeAll:         { fontSize: 12, fontFamily: FontFamily.semiBold, color: Colors.primary, letterSpacing: 0.5 },
  tasksScroll:    { paddingHorizontal: 24, paddingBottom: 4 },

  docRow:         { flexDirection: 'row', backgroundColor: Colors.white, borderRadius: 14, marginHorizontal: 24, marginBottom: 10, padding: 16, borderWidth: 1, borderColor: Colors.secondary + '60', shadowColor: Colors.primary, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 2 },
  docLeft:        { flex: 1 },
  docRight:       { flex: 1, paddingLeft: 16 },
  docDivider:     { width: 1, backgroundColor: Colors.border + '30', marginHorizontal: 8 },
  docType:        { fontSize: 10, fontFamily: FontFamily.regular,  color: Colors.textSecondary, marginBottom: 2 },
  docName:        { fontSize: 14, fontFamily: FontFamily.bold,     color: Colors.textPrimary,   marginBottom: 6 },
  docSub:         { fontSize: 10, fontFamily: FontFamily.regular,  color: Colors.textSecondary, marginBottom: 3 },
  docDate:        { fontSize: 13, fontFamily: FontFamily.semiBold, color: Colors.textPrimary },
  daysChip:       { alignSelf: 'flex-start', backgroundColor: Colors.secondary + '40', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 },
  daysChipUrgent: { backgroundColor: Colors.primary + '20' },
  daysText:       { fontSize: 11, fontFamily: FontFamily.semiBold, color: Colors.textPrimary },
  daysTextUrgent: { color: Colors.primary },

  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, paddingHorizontal: 24 },
  actionCard:  { width: (SW - 48 - 12) / 2, backgroundColor: Colors.white, borderRadius: 14, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12, shadowColor: Colors.primary, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 2 },
  actionIcon:  { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  actionEmoji: { fontSize: 18 },
  actionLabel: { fontSize: 13, fontFamily: FontFamily.semiBold, color: Colors.textPrimary, flex: 1 },
});