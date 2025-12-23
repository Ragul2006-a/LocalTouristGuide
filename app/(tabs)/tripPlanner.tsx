import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { PLACES } from '../data/places';

type DayPlan = {
  day: number;
  places: string[];
  aiText: string;
};

// Unique categories from your data
const categories = Array.from(new Set(PLACES.map(p => p.category)));

export default function TripPlanner() {
  const [days, setDays] = useState<number | null>(null);
  const [interest, setInterest] = useState<string | null>(null);
  const [itinerary, setItinerary] = useState<DayPlan[]>([]);
  const [saved, setSaved] = useState<DayPlan[] | null>(null);

  const generateAIText = (day: number, places: string[]) =>
    `Day ${day} is planned to explore ${places.join(
      ' and '
    )}. These destinations are selected based on your interest, offering sightseeing, relaxation, and authentic local experiences.`;

  const generateItinerary = () => {
    if (!days || !interest) {
      Alert.alert('Missing details', 'Please select days and interest');
      return;
    }

    const filteredPlaces = PLACES.filter(
      p => p.category === interest
    ).map(p => p.name);

    if (filteredPlaces.length === 0) {
      Alert.alert('No places found for this category');
      return;
    }

    const plan: DayPlan[] = [];

    for (let i = 0; i < days; i++) {
      const selectedPlaces = filteredPlaces.slice(i * 2, i * 2 + 2);
      if (selectedPlaces.length === 0) break;

      plan.push({
        day: i + 1,
        places: selectedPlaces,
        aiText: generateAIText(i + 1, selectedPlaces),
      });
    }

    setItinerary(plan);
  };

  const saveItinerary = () => {
    setSaved(itinerary);
    Alert.alert('Saved', 'Your itinerary has been saved successfully');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        <Ionicons name="map" size={28} color="#1976D2" /> AI Trip Planner – Coimbatore
      </Text>

      {/* Trip Duration */}
      <Text style={styles.label}>
        <MaterialIcons name="date-range" size={18} /> Trip Duration
      </Text>
      <View style={styles.row}>
        {[1, 2, 3, 4, 5].map(d => (
          <TouchableOpacity
            key={d}
            style={[styles.option, days === d && styles.selected]}
            onPress={() => setDays(d)}
          >
            <Text style={styles.optionText}>{d} Day</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Interest */}
      <Text style={styles.label}>
        <Ionicons name="heart" size={18} /> Choose Interest
      </Text>
      <View style={styles.row}>
        {categories.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[styles.option, interest === cat && styles.selected]}
            onPress={() => setInterest(cat)}
          >
            <Text style={styles.optionText}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Generate */}
      <TouchableOpacity style={styles.button} onPress={generateItinerary}>
        <Ionicons name="sparkles" size={18} color="#fff" />
        <Text style={styles.buttonText}> Generate Itinerary</Text>
      </TouchableOpacity>

      {/* Itinerary */}
      {itinerary.length > 0 && (
        <View style={styles.itineraryBox}>
          <Text style={styles.sectionTitle}>
            <Ionicons name="calendar" size={20} /> Your Trip Plan
          </Text>

          {itinerary.map(day => (
            <View key={day.day} style={styles.dayCard}>
              <Text style={styles.dayTitle}>
                <MaterialIcons name="place" size={16} /> Day {day.day}
              </Text>

              {day.places.map(place => (
                <Text key={place} style={styles.place}>• {place}</Text>
              ))}

              <Text style={styles.aiText}>{day.aiText}</Text>
            </View>
          ))}

          <TouchableOpacity style={styles.saveButton} onPress={saveItinerary}>
            <Ionicons name="save" size={18} color="#fff" />
            <Text style={styles.saveText}> Save Itinerary</Text>
          </TouchableOpacity>
        </View>
      )}

      {saved && (
        <Text style={styles.savedText}>
          <Ionicons name="checkmark-circle" size={16} /> Itinerary Saved Successfully
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#F3F6FA',
    flexGrow: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  label: {
    fontSize: 17,
    fontWeight: '600',
    marginTop: 15,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 10,
  },
  option: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 20,
    margin: 6,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  selected: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  optionText: {
    fontWeight: '600',
  },
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1976D2',
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 6,
  },
  itineraryBox: {
    marginTop: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  dayCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  dayTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  place: {
    fontSize: 14,
    color: '#333',
  },
  aiText: {
    marginTop: 8,
    fontSize: 13,
    color: '#555',
    fontStyle: 'italic',
  },
  saveButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    backgroundColor: '#FF9800',
    padding: 14,
    borderRadius: 12,
  },
  saveText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 6,
  },
  savedText: {
    textAlign: 'center',
    marginTop: 15,
    color: 'green',
    fontWeight: 'bold',
  },
});
