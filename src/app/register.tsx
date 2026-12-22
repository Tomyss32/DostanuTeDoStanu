import { useRouter } from 'expo-router';
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RegisterScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backButton}>← Zpět</Text>
        </Pressable>

        <Text style={styles.logo}>DoStanu</Text>
        <Text style={styles.title}>Vytvořit účet</Text>
        <Text style={styles.description}>
          Zaregistruj se a naplánuj si svůj další výlet.
        </Text>

        <Text style={styles.label}>Jméno</Text>
        <TextInput
          style={styles.input}
          placeholder="Tvoje jméno"
          autoCapitalize="words"
        />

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
          placeholder="Vytvoř si heslo"
          secureTextEntry
        />

        <Text style={styles.label}>Potvrzení hesla</Text>
        <TextInput
          style={styles.input}
          placeholder="Zadej heslo znovu"
          secureTextEntry
        />

        <Pressable
          style={styles.button}
          onPress={() =>
            Alert.alert('Registrace', 'Vytváření účtu zapojíme později.')
          }
        >
          <Text style={styles.buttonText}>Vytvořit účet</Text>
        </Pressable>

        <Pressable
          onPress={() => router.push('/login')}
          style={styles.loginLink}
        >
          <Text style={styles.loginLinkText}>Už máš účet? Přihlas se</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F7F0',
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 24,
  },
  backButton: {
    color: '#315C35',
    fontSize: 16,
    marginBottom: 28,
  },
  logo: {
    color: '#315C35',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 24,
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
    lineHeight: 23,
    marginBottom: 24,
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
    marginBottom: 16,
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
  loginLink: {
    alignItems: 'center',
    marginTop: 20,
  },
  loginLinkText: {
    color: '#315C35',
    fontSize: 15,
    fontWeight: '600',
  },
});