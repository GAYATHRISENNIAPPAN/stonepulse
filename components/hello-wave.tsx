import { Stack, usePathname } from 'expo-router';
import { View } from 'react-native';
import Footer from '../../components/Footer';

export default function Layout() {
  const pathname = usePathname();

  const hideFooter =
    pathname.includes('getstarted') || pathname.includes('login');

  return (
    <View style={{ flex: 1 }}>
      
      {/* Screens */}
      <View style={{ flex: 1 }}>
        <Stack screenOptions={{ headerShown: false }} />
      </View>

      {/* Footer */}
      {!hideFooter && <Footer />}
      
    </View>
  );
}