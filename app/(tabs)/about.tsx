import React from 'react';
import { View, ScrollView, Image, Linking } from 'react-native';
import { Text, Button, Card, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { PLACES } from '../data/places';

export default function About() {
  const theme = useTheme();

  const features = [
    {
      icon: 'map-marker-path',
      title: 'Explore Destinations',
      desc: 'Temples, waterfalls, parks, malls, and museums nearby.',
      color: '#4CAF50',
    },
    {
      icon: 'calendar-text',
      title: 'Plan Trips',
      desc: 'AI-powered trip planner for 1-5 day itineraries.',
      color: '#1976D2',
    },
    {
      icon: 'map',
      title: 'View Map',
      desc: 'Locate attractions easily on an interactive map.',
      color: '#FF9800',
    },
    {
      icon: 'alert-circle',
      title: 'Emergency Help',
      desc: 'Quick access to SOS and tourist helpline contacts.',
      color: '#E53935',
    },
  ];

  const topPlaces = PLACES
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);

  const categories = Array.from(new Set(PLACES.map(p => p.category)));

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background, padding: 16 }}>
      <Text variant="headlineMedium" style={{ fontWeight: 'bold', marginBottom: 8 }}>
        Local Tourist Attraction Guide
      </Text>
      <Text style={{ marginBottom: 12, color: theme.colors.onSurfaceVariant }}>
        Discover Sulur and Coimbatore’s best spots. Browse categories, check hours, fees, and plan trips smartly.
      </Text>

      {/* Feature Cards */}
      <Text variant="titleMedium" style={{ marginVertical: 12, fontWeight: '600' }}>
        App Features
      </Text>
      {features.map(f => (
        <Card key={f.title} style={{ marginBottom: 12, backgroundColor: '#f9f9f9' }}>
          <Card.Content style={{ flexDirection: 'row', alignItems: 'center' }}>
            <MaterialCommunityIcons name={f.icon} size={28} color={f.color} style={{ marginRight: 12 }} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{f.title}</Text>
              <Text style={{ color: '#555', marginTop: 2 }}>{f.desc}</Text>
            </View>
          </Card.Content>
        </Card>
      ))}

      {/* Categories Overview */}
      <Text variant="titleMedium" style={{ marginVertical: 12, fontWeight: '600' }}>
        Browse Categories
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
        {categories.map(cat => (
          <Card key={cat} style={{ width: 120, marginRight: 10, padding: 8, backgroundColor: '#E3F2FD' }}>
            <Text style={{ textAlign: 'center', fontWeight: 'bold' }}>{cat}</Text>
            <Text style={{ fontSize: 12, color: '#555', textAlign: 'center', marginTop: 4 }}>
              {PLACES.filter(p => p.category === cat).length} places
            </Text>
          </Card>
        ))}
      </ScrollView>

      {/* Top Rated Attractions */}
      <Text variant="titleMedium" style={{ marginVertical: 12, fontWeight: '600' }}>
        ⭐ Top Rated Attractions
      </Text>
      {topPlaces.map(p => (
        <Card key={p.id} style={{ marginBottom: 12 }}>
          <Card.Cover source={{ uri: p.images[0] }} />
          <Card.Content>
            <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{p.name}</Text>
            <Text style={{ color: '#555' }}>{p.category} • ⭐ {p.rating}</Text>
          </Card.Content>
        </Card>
      ))}

      {/* Quick Action Buttons */}
      <Text variant="titleMedium" style={{ marginVertical: 12, fontWeight: '600' }}>
        Quick Access
      </Text>
      <Button
        mode="contained"
        icon="calendar-text"
        style={{ marginBottom: 10 }}
        onPress={() => Linking.openURL('/(tabs)/tripPlanner')}
      >
        AI Trip Planner
      </Button>
      <Button
        mode="contained"
        icon="map"
        style={{ marginBottom: 10 }}
        onPress={() => Linking.openURL('/(tabs)/map')}
      >
        Explore Map
      </Button>
      <Button
        mode="contained"
        icon="alert-circle"
        style={{ marginBottom: 10 }}
        onPress={() => Linking.openURL('/(tabs)/help')}
      >
        Help & SOS
      </Button>

      {/* Footer */}
      <Text style={{ marginTop: 20, fontSize: 12, color: '#888', textAlign: 'center' }}>
        © 2025 Local Tourist Attraction Guide. Data sources: Google Maps, OpenStreetMap.
      </Text>
    </ScrollView>
  );
}
