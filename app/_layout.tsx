import { Colors } from '@/constants/theme';
import { Stack } from 'expo-router';
import { useColorScheme } from 'react-native';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const theme=colorScheme=='dark'? Colors.dark : Colors.light

  return ( 
      <Stack screenOptions={{headerStyle: { backgroundColor: theme.background}, headerTintColor: theme.text }}>
        <Stack.Screen name="index" options={{ headerShown: false,title:'Home' }} />
          <Stack.Screen name="Menu" 
            options={{ headerShown: true ,title:'Menu',headerTitle:'Coffee Shop menu'}} />
          <Stack.Screen name="Contact" 
            options={{ headerShown: true, title:'Contact',headerTitle:'Contact Us' }} />
      </Stack>
  );
}
