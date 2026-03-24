// app/index.tsx
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  StatusBar,
} from 'react-native';
import { useRouter, Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Colors = {
  primary: '#E2852E',
  secondary: '#F5C857',
  textPrimary: '#1A1A1A',
  textSecondary: '#5F5F5F',
  white: '#FFFFFF',
};

const FontFamily = {
  regular: 'SourceSans3_400Regular',
  semiBold: 'SourceSans3_600SemiBold',
  bold: 'SourceSans3_700Bold',
};

export default function GetStartedScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const logoAnim   = useRef(new Animated.Value(0)).current;
  const logoScale  = useRef(new Animated.Value(0.7)).current;
  const panelY     = useRef(new Animated.Value(80)).current;
  const panelAlpha = useRef(new Animated.Value(0)).current;
  const btnAlpha   = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(logoAnim,  { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.spring(logoScale, { toValue: 1, tension: 55, friction: 7, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(panelY,     { toValue: 0, duration: 480, useNativeDriver: true }),
        Animated.timing(panelAlpha, { toValue: 1, duration: 480, useNativeDriver: true }),
      ]),
      Animated.timing(btnAlpha, { toValue: 1, duration: 300, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={styles.root}>
      <Tabs.Screen
        options={{
          headerShown: false,
          tabBarStyle: { display: 'none' },
          tabBarItemStyle: { display: 'none' },
        }}
      />

      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" translucent={false} />

      {/* ── Top white section ── */}
      <Animated.View
        style={[
          styles.topSection,
          { opacity: logoAnim, transform: [{ scale: logoScale }] },
        ]}
      >
        <View style={styles.logoMark}>
          <View style={styles.crossV} />
          <View style={styles.crossH} />
        </View>

        <Text style={styles.appName}>H M S</Text>
        <Text style={styles.appSub}>HOSPITAL MANAGEMENT</Text>
        <View style={styles.nameDivider} />
        <Text style={styles.heroCaption}>
          Your complete hospital experience,{'\n'}right in your pocket.
        </Text>
      </Animated.View>

      {/* ── Bottom yellow panel ── */}
      <Animated.View
        style={[
          styles.bottomPanel,
          {
            opacity: panelAlpha,
            transform: [{ translateY: panelY }],
            paddingBottom: insets.bottom + 32,
          },
        ]}
      >
        <Text style={styles.welcomeTitle}>Welcome</Text>
        <Text style={styles.welcomeBody}>
          Book appointments, view records, connect with doctors and manage
          your health — all in one place.
        </Text>

        <Animated.View style={{ opacity: btnAlpha }}>
          <TouchableOpacity
            style={styles.signInButton}
            onPress={() => router.push('/login')}
            activeOpacity={0.85}
          >
            <Text style={styles.signInText}>Sign In</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  topSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 32,
  },

  logoMark: {
    width: 96,
    height: 96,
    borderRadius: 26,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },

  crossV: {
    position: 'absolute',
    width: 14,
    height: 50,
    backgroundColor: Colors.secondary,
    borderRadius: 5,
  },

  crossH: {
    position: 'absolute',
    width: 50,
    height: 14,
    backgroundColor: Colors.secondary,
    borderRadius: 5,
  },

  appName: {
    fontSize: 38,
    fontFamily: FontFamily.bold,
    color: Colors.textPrimary,
    letterSpacing: 8,
  },

  appSub: {
    fontSize: 10,
    fontFamily: FontFamily.semiBold,
    color: Colors.primary,
    letterSpacing: 3,
    marginTop: 6,
    textTransform: 'uppercase',
  },

  nameDivider: {
    width: 40,
    height: 2.5,
    borderRadius: 2,
    backgroundColor: Colors.primary,
    marginTop: 14,
    marginBottom: 18,
  },

  heroCaption: {
    fontSize: 15,
    fontFamily: FontFamily.regular,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },

  bottomPanel: {
    backgroundColor: Colors.secondary,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingTop: 32,
    paddingHorizontal: 28,
  },

  welcomeTitle: {
    fontSize: 30,
    fontFamily: FontFamily.bold,
    color: Colors.textPrimary,
    marginBottom: 12,
  },

  welcomeBody: {
    fontSize: 14,
    fontFamily: FontFamily.regular,
    color: '#5a4a00',
    lineHeight: 22,
    marginBottom: 28,
  },

  signInButton: {
    backgroundColor: Colors.textPrimary,
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: 'center',
    width: '100%',
  },

  signInText: {
    fontSize: 15,
    fontFamily: FontFamily.semiBold,
    color: Colors.secondary,
    letterSpacing: 0.3,
  },
});
