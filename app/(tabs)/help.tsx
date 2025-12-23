import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
  Alert,
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

type HelpItem = {
  title: string;
  description: string;
  phone?: string;
};

const emergencyContacts: HelpItem[] = [
  {
    title: 'Police',
    description: 'Emergency police assistance',
    phone: '100',
  },
  {
    title: 'Ambulance',
    description: 'Medical emergency support',
    phone: '108',
  },
  {
    title: 'Fire & Rescue',
    description: 'Fire and disaster emergency',
    phone: '101',
  },
  {
    title: 'Tourist Helpline',
    description: 'Tamil Nadu Tourism Support',
    phone: '18004253111',
  },
];

export default function Help() {
  const makeCall = (phone?: string) => {
    if (!phone) return;
    Linking.openURL(`tel:${phone}`).catch(() =>
      Alert.alert('Error', 'Unable to make a call')
    );
  };

  const getIcon = (title: string) => {
    switch (title) {
      case 'Police':
        return <Ionicons name="shield-checkmark" size={22} color="#1976D2" />;
      case 'Ambulance':
        return <FontAwesome5 name="ambulance" size={20} color="#E53935" />;
      case 'Fire & Rescue':
        return <MaterialIcons name="local-fire-department" size={22} color="#FB8C00" />;
      case 'Tourist Helpline':
        return <Ionicons name="information-circle" size={22} color="#4CAF50" />;
      default:
        return null;
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        <Ionicons name="warning" size={28} color="#E53935" /> Help & Emergency
      </Text>

      <Text style={styles.subtitle}>
        Stay safe during your travel. Quick access to emergency services and tourist help.
      </Text>

      {/* Emergency Contacts */}
      {emergencyContacts.map(item => (
        <View key={item.title} style={styles.card}>
          <View style={styles.row}>
            {getIcon(item.title)}
            <Text style={styles.cardTitle}> {item.title}</Text>
          </View>

          <Text style={styles.cardDesc}>{item.description}</Text>

          {item.phone && (
            <TouchableOpacity
              style={styles.callButton}
              onPress={() => makeCall(item.phone)}
            >
              <Ionicons name="call" size={18} color="#fff" />
              <Text style={styles.callText}> Call {item.phone}</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}

      {/* Safety Tips */}
      <View style={styles.tipsBox}>
        <Text style={styles.tipsTitle}>
          <Ionicons name="alert-circle" size={20} /> Safety Tips
        </Text>
        <Text style={styles.tip}>• Keep emergency numbers saved</Text>
        <Text style={styles.tip}>• Follow local rules and customs</Text>
        <Text style={styles.tip}>• Avoid traveling alone at night</Text>
        <Text style={styles.tip}>• Carry ID and medical info</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#F5F7FA',
    flexGrow: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    textAlign: 'center',
    fontSize: 14,
    color: '#555',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  cardDesc: {
    fontSize: 14,
    color: '#444',
    marginVertical: 5,
  },
  callButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    backgroundColor: '#E53935',
    padding: 12,
    borderRadius: 10,
  },
  callText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 6,
  },
  tipsBox: {
    marginTop: 20,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 14,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  tip: {
    fontSize: 14,
    color: '#333',
    marginVertical: 2,
  },
});
