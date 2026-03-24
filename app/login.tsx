// app/login.tsx
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter, Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, FontFamily, Typography } from '../constants/theme';

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const isValid = userId.trim() !== '' && password.trim() !== '';

  // ── Same animation sequence as GetStartedScreen ──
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

      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} translucent={false} />

      {/* ── Top white section — identical to GetStarted ── */}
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
          Sign in to access your{'\n'}health dashboard.
        </Text>
      </Animated.View>

      {/* ── Bottom yellow panel — same shape, holds the form ── */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        <Animated.View
          style={[
            styles.bottomPanel,
            {
              opacity: panelAlpha,
              transform: [{ translateY: panelY }],
              paddingBottom: insets.bottom + 20,
            },
          ]}
        >
          <Text style={styles.welcomeTitle}>Welcome Back</Text>

          {/* User ID */}
          <View
            style={[
              styles.inputWrapper,
              focusedField === 'userId' && styles.inputWrapperFocused,
            ]}
          >
            <TextInput
              style={styles.input}
              placeholder="User ID"
              placeholderTextColor="#8a7520"
              value={userId}
              onChangeText={setUserId}
              onFocus={() => setFocusedField('userId')}
              onBlur={() => setFocusedField(null)}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          {/* Password */}
          <View
            style={[
              styles.inputWrapper,
              focusedField === 'password' && styles.inputWrapperFocused,
            ]}
          >
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#8a7520"
              value={password}
              onChangeText={setPassword}
              onFocus={() => setFocusedField('password')}
              onBlur={() => setFocusedField(null)}
              secureTextEntry
            />
          </View>

          {/* Login button — same pill style as GetStarted's Sign In */}
          <Animated.View style={{ opacity: btnAlpha }}>
            <TouchableOpacity
              style={[
                styles.loginButton,
                !isValid && styles.loginButtonDisabled,
              ]}
              disabled={!isValid}
              onPress={() => router.push('/home')}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.loginText,
                  !isValid && styles.loginTextDisabled,
                ]}
              >
                Login
              </Text>
            </TouchableOpacity>
          </Animated.View>

          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backLink}
            activeOpacity={0.7}
          >
            
          </TouchableOpacity>
        </Animated.View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.white,
  },

  // ── Top section — mirrors GetStarted exactly ──
  topSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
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
    fontFamily: FontFamily.bold,         // SourceSans3_700Bold
    color: Colors.textPrimary,
    letterSpacing: 8,
  },

  appSub: {
    fontSize: 10,
    fontFamily: FontFamily.semiBold,     // SourceSans3_600SemiBold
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
    ...Typography.body,                  // fontSize:15, SourceSans3_400Regular, lineHeight:22
    color: Colors.textSecondary,
    textAlign: 'center',
  },

  // ── Bottom panel — mirrors GetStarted exactly ──
  bottomPanel: {
    backgroundColor: Colors.secondary,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingTop: 20,
    paddingHorizontal: 28,
  },

  welcomeTitle: {
    ...Typography.title,                 // fontSize:26, SourceSans3_700Bold, lineHeight:34
    color: Colors.textPrimary,
    textAlign: 'left',
    marginTop: 0,
    marginBottom: 12,
  },

  // ── Inputs ──
  inputWrapper: {
    backgroundColor: 'rgba(255,255,255,0.55)',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: 'transparent',
    marginBottom: 10,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === 'ios' ? 10 : 2,
  },

  inputWrapperFocused: {
    backgroundColor: Colors.white,
    borderColor: Colors.border,          // Colors.border = '#E2852E' = Colors.primary
  },

  input: {
    ...Typography.body,                  // fontSize:15, SourceSans3_400Regular, lineHeight:22
    color: Colors.textPrimary,
  },

  // ── Login button — identical pill to GetStarted's Sign In ──
  loginButton: {
    backgroundColor: Colors.textPrimary,
    borderRadius: 50,
    paddingVertical: 14,
    alignItems: 'center',
    width: '100%',
    marginTop: 2,
  },

  loginButtonDisabled: {
    backgroundColor: 'rgba(26,26,26,0.35)',
  },

  loginText: {
    ...Typography.button,                // fontSize:14, SourceSans3_600SemiBold, letterSpacing:0.5
    color: Colors.secondary,
  },

  loginTextDisabled: {
    color: 'rgba(245,200,87,0.5)',
  },

  backLink: {
    alignItems: 'center',
    marginTop: 12,
  },

  backLinkText: {
    ...Typography.body,
    color: '#5a4a00',
  },
});
