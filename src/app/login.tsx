import { useRouter } from 'expo-router';
import {
    Alert,
    Pressable,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

export default function LoginScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backButton}>← Zpět</Text>
        </Pressable>

        <Text style={styles.logo}>DoStanu</Text>
        <Text style={styles.title}>Přihlášení</Text>
        <Text style={styles.description}>
          Přihlas se a naplánuj si další výlet.
        </Text>

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={styles.input}
          placeholder="vas@email.cz"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Heslo</Text>
        <TextInput
          style={styles.input}
          placeholder="Zadej heslo"
          secureTextEntry
        />

        <Pressable
          style={styles.button}
          onPress={() =>
            Alert.alert('Přihlášení', 'Přihlášení zapojíme později.')
          }
        >
          <Text style={styles.buttonText}>Přihlásit se</Text>
        </Pressable>
                <Pressable
          style={styles.registerLink}
          onPress={() => router.push('/register')}
        >
          <Text style={styles.registerLinkText}>
            Poprvé v aplikaci? Vytvořit účet
          </Text>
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
  backButton: {
    color: '#315C35',
    fontSize: 16,
    marginBottom: 36,
  },
  logo: {
    color: '#315C35',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 32,
  },
  title: {
    color: '#243426',
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 8,
  },
  description: {
    color: '#667166',
    fontSize: 16,
    marginBottom: 28,
  },
  label: {
    color: '#243426',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D8DED3',
    borderRadius: 12,
    borderWidth: 1,
    fontSize: 16,
    marginBottom: 20,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  button: {
    alignItems: 'center',
    backgroundColor: '#315C35',
    borderRadius: 14,
    marginTop: 8,
    paddingVertical: 16,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
    registerLink: {
    alignItems: 'center',
    marginTop: 20,
  },
  registerLinkText: {
    color: '#315C35',
    fontSize: 15,
    fontWeight: '600',
  },
});