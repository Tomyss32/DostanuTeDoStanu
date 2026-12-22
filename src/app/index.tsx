import { useRouter } from 'expo-router';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.logo}>DoStanu</Text>

        <View style={styles.illustration}>
          <Text style={styles.illustrationEmoji}>🏕️</Text>
          <Text style={styles.illustrationText}>Tvůj další výlet začíná tady</Text>
        </View>

        <Text style={styles.title}>Vyraz za dobrodružstvím</Text>
        <Text style={styles.description}>
          Najdi místo pro stanování a naplánuj si cestu do přírody.
        </Text>

        <Pressable
          style={styles.primaryButton}
          onPress={() => router.replace('/home')}
        >
          <Text style={styles.primaryButtonText}>Domů</Text>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.secondaryButtonText}>Přihlásit se</Text>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.push('/register')}
        >
          <Text style={styles.secondaryButtonText}>Vytvořit účet</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F7F0',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  logo: {
    color: '#315C35',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 32,
  },
  illustration: {
    minHeight: 190,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E6EDDF',
    borderRadius: 24,
    marginBottom: 32,
  },
  illustrationEmoji: {
    fontSize: 64,
    marginBottom: 12,
  },
  illustrationText: {
    color: '#315C35',
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    color: '#243426',
    fontSize: 30,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    color: '#667166',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 28,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: '#315C35',
    borderRadius: 14,
    paddingVertical: 16,
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
    secondaryButton: {
    alignItems: 'center',
    borderColor: '#315C35',
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 15,
    marginBottom: 12,
  },
  secondaryButtonText: {
    color: '#315C35',
    fontSize: 16,
    fontWeight: '700',
  },
});