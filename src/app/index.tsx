
import { Link } from 'expo-router';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>MODUL 6</Text>
      <Text style={styles.subtitle}>Push Notification</Text>

      {/* Menu Local Notification */}
      <Link href="/local" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>
            Local Notification
          </Text>
        </Pressable>
      </Link>

      {/* Menu Remote Push Notification */}
      <Link href="/push" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>
            Remote Push Notification
          </Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#09090b',
    gap: 15,
  },
  title: {
    textAlign: 'center',
    color: '#fafafa',
    fontSize: 26,
    fontWeight: 'bold',
  },
  subtitle: {
    textAlign: 'center',
    color: '#a1a1aa',
    marginBottom: 20,
  },
  button: {
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#27272a',
  },
  buttonText: {
    textAlign: 'center',
    color: '#fafafa',
    fontWeight: 'bold',
  },
});
