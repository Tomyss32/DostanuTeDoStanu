import AppMap from '@/components/AppMap';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type TabId = 'home' | 'map' | 'post' | 'stats' | 'account';

const tabs: { id: TabId; label: string; icon: string; title: string }[] = [
  { id: 'account', label: 'Účet', icon: '⚙', title: 'Nastavení a účet' },
  { id: 'map', label: 'Mapa', icon: '⌖', title: 'Mapa' },
  { id: 'home', label: 'Domů', icon: '⌂', title: 'Domů' },
  { id: 'post', label: 'Post', icon: '✎', title: 'Příspěvky' },
  { id: 'stats', label: 'Statistiky', icon: '▥', title: 'Statistiky' },
];

export default function HomeScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const selectedTab = tabs.find((tab) => tab.id === activeTab);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.container}
      >
        <View style={styles.header}>
          <Text style={styles.logo}>DoStanu</Text>

          <Pressable
            style={styles.loginTopButton}
            onPress={() => router.push('/login')}
          >
            <Text style={styles.loginTopButtonText}>Přihlásit se</Text>
          </Pressable>
        </View>

        {activeTab === 'home' ? (
          <>
            <Text style={styles.greeting}>Ahoj, dobrodruhu 👋</Text>
            <Text style={styles.title}>Kam vyrazíme? </Text>
            <Text style={styles.description}>
              Najdi místo pro stanování a naplánuj si cestu do přírody.
            </Text>

            <View style={styles.mapCard}>
              <Text style={styles.mapEmoji}>🌲 ⛰️ 🏕️</Text>
              <Text style={styles.mapTitle}>Objevuj místa v okolí</Text>
              <Text style={styles.mapDescription}>
                Prohlédni si mapu a najdi místo na svůj další výlet.
              </Text>

              <Pressable
                style={styles.lightButton}
                onPress={() => setActiveTab('map')}
              >
                <Text style={styles.lightButtonText}>Otevřít mapu</Text>
              </Pressable>
            </View>

            <Text style={styles.sectionTitle}>Naplánuj si cestu</Text>
            <Text style={styles.sectionDescription}>
              Vyber si místo a připrav se na dobrodružství.
            </Text>

            <Pressable
              style={styles.primaryButton}
              onPress={() =>
                Alert.alert('Plánování', 'Plánování cesty přidáme později.')
              }
            >
              <Text style={styles.primaryButtonText}>Naplánovat cestu</Text>
            </Pressable>
          </>
        ) : activeTab === 'map' ? (
          <View style={styles.mapScreen}>
            <Text style={styles.placeholderTitle}>Mapa</Text>
            <Text style={styles.placeholderDescription}>
              Prohlédni si okolí a vyber místo pro výlet.
            </Text>

            <AppMap style={styles.mapView} />
          </View>
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderTitle}>
              {selectedTab?.title}
            </Text>
            <Text style={styles.placeholderDescription}>
              Tuhle sekci spolu postupně doplníme.
            </Text>

            {activeTab === 'account' && (
              <Pressable
                style={styles.primaryButton}
                onPress={() => router.push('/login')}
              >
                <Text style={styles.primaryButtonText}>Přihlásit se</Text>
              </Pressable>
            )}
          </View>
        )}
      </ScrollView>

      <View style={styles.tabBar}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <Pressable
              key={tab.id}
              style={styles.tabItem}
              onPress={() => setActiveTab(tab.id)}
            >
              <Text
                style={[
                  styles.tabIcon,
                  isActive && styles.activeTabText,
                ]}
              >
                {tab.icon}
              </Text>
              <Text
                style={[
                  styles.tabLabel,
                  isActive && styles.activeTabText,
                ]}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F7F0',
  },
  scroll: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 18,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 36,
  },
  logo: {
    color: '#315C35',
    fontSize: 22,
    fontWeight: '700',
  },
  loginTopButton: {
    borderColor: '#315C35',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  loginTopButtonText: {
    color: '#315C35',
    fontSize: 14,
    fontWeight: '700',
  },
  greeting: {
    color: '#667166',
    fontSize: 16,
    marginBottom: 8,
  },
  title: {
    color: '#243426',
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 10,
  },
  description: {
    color: '#667166',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
  },
  mapCard: {
    backgroundColor: '#315C35',
    borderRadius: 22,
    padding: 22,
    marginBottom: 30,
  },
  mapEmoji: {
    fontSize: 34,
    marginBottom: 18,
  },
  mapTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '700',
    marginBottom: 8,
  },
  mapDescription: {
    color: '#E7EFE4',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 18,
  },
  lightButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  lightButtonText: {
    color: '#315C35',
    fontSize: 15,
    fontWeight: '700',
  },
  sectionTitle: {
    color: '#243426',
    fontSize: 21,
    fontWeight: '700',
    marginBottom: 8,
  },
  sectionDescription: {
    color: '#667166',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 18,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: '#315C35',
    borderRadius: 14,
    paddingVertical: 16,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  mapScreen: {
    flex: 1,
  },
  mapView: {
    width: '100%',
    height: 440,
    borderRadius: 18,
    marginTop: 20,
  },
  placeholder: {
    flex: 1,
    minHeight: 300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderTitle: {
    color: '#243426',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 10,
    textAlign: 'center',
  },
  placeholderDescription: {
    color: '#667166',
    fontSize: 16,
    textAlign: 'center',
  },
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderTopColor: '#D8DED3',
    borderTopWidth: 1,
    paddingTop: 8,
    paddingBottom: 4,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    color: '#7D887D',
    fontSize: 21,
    lineHeight: 26,
    marginBottom: 2,
  },
  tabLabel: {
    color: '#7D887D',
    fontSize: 10,
    fontWeight: '600',
  },
  activeTabText: {
    color: '#315C35',
  },
});