// app/place.tsx
import React, { useMemo } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { PLACES } from './data/places';
import { ScrollView, Image, View } from 'react-native';
import { Appbar, Text, useTheme, Chip } from 'react-native-paper';

export default function PlaceDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const router = useRouter();
  const place = useMemo(() => PLACES.find((p) => p.id === id), [id]);

  if (!place) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Place not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title={place.name} />
      </Appbar.Header>

      {place.images?.[0] ? (
        <Image
          source={{ uri: place.images[0] }}
          style={{ width: '100%', height: 220 }}
          resizeMode="cover"
        />
      ) : null}

      <View style={{ padding: 16 }}>
        <Text variant="titleMedium">{place.category} • {place.district}</Text>
        <Text style={{ marginTop: 8 }}>{place.description}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
          {place.tags?.map((t) => <Chip key={t}>{t}</Chip>)}
        </View>
        {place.address ? (
          <Text style={{ marginTop: 12, color: theme.colors.muted }}>
            Address: {place.address}
          </Text>
        ) : null}
        {place.hours ? (
          <Text style={{ marginTop: 4, color: theme.colors.muted }}>
            Hours: {place.hours}
          </Text>
        ) : null}
      </View>
    </ScrollView>
  );
}
