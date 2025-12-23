// app/tabs/index.tsx
import React, { useMemo, useState } from 'react';
import { FlatList, View } from 'react-native';
import { Searchbar, Text, useTheme } from 'react-native-paper';
import { PLACES, type Place, type Category } from '../data/places';
import { PlaceCard } from '../components/PlaceCard';
import { CategoryChips } from '../components/CategoryChips';
import { useRouter } from 'expo-router';

export default function Explore() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Category | 'All'>('All');
  const theme = useTheme();
  const router = useRouter();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PLACES.filter((p) => {
      const catOk = selected === 'All' ? true : p.category === selected;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q)) ||
        p.district.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, selected]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={{ paddingHorizontal: 16, paddingTop: 16 }}>
        <Text variant="headlineSmall">Explore attractions</Text>
        <Text variant="bodyMedium" style={{ color: theme.colors.muted }}>
          Find the best spots around Sulur and Coimbatore
        </Text>
      </View>

      <View style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 }}>
        <Searchbar
          placeholder="Search by name, tag, or district"
          value={query}
          onChangeText={setQuery}
          style={{ borderRadius: 12 }}
        />
      </View>

      <CategoryChips selected={selected} onSelect={setSelected} />

      <FlatList
        data={filtered}
        keyExtractor={(item: Place) => item.id}
        renderItem={({ item }) => (
          <PlaceCard
            place={item}
            onPress={() => router.push({ pathname: '/place', params: { id: item.id } })}
          />
        )}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
}
