// app/components/CategoryChips.tsx
import React from 'react';
import { ScrollView, View } from 'react-native';
import { Chip, useTheme } from 'react-native-paper';
import type { Category } from '../data/places';

const ALL: Category[] = [
  'Historical', 'Nature', 'Temple', 'Museum', 'Food', 'Shopping', 'Park', 'Viewpoint',
];

export function CategoryChips({
  selected,
  onSelect,
}: {
  selected?: Category | 'All';
  onSelect: (c: Category | 'All') => void;
}) {
  const theme = useTheme();
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
    >
      <Chip
        selected={selected === 'All' || !selected}
        onPress={() => onSelect('All')}
        selectedColor={theme.colors.primary}
      >
        All
      </Chip>
      {ALL.map((c) => (
        <Chip
          key={c}
          selected={selected === c}
          onPress={() => onSelect(c)}
          selectedColor={theme.colors.primary}
        >
          {c}
        </Chip>
      ))}
    </ScrollView>
  );
}
