import {
    StyleSheet,
    Text,
    View,
    type StyleProp,
    type ViewStyle,
} from 'react-native';

type AppMapProps = {
  style?: StyleProp<ViewStyle>;
};

export default function AppMap({ style }: AppMapProps) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.icon}>🗺️</Text>
      <Text style={styles.title}>Mapa v mobilní aplikaci</Text>
      <Text style={styles.description}>
        Interaktivní mapu otevři v Expo Go na iPhonu.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E6EDDF',
    padding: 24,
  },
  icon: {
    fontSize: 42,
    marginBottom: 12,
  },
  title: {
    color: '#315C35',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  description: {
    color: '#667166',
    fontSize: 14,
    textAlign: 'center',
  },
});