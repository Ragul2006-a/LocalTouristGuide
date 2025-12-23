// app/components/PlaceCard.tsx
import React from 'react';
import { Image, View } from 'react-native';
import { Card, Text, useTheme, IconButton } from 'react-native-paper';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import type { Place } from '../data/places';

export function PlaceCard({ place, onPress }: { place: Place; onPress?: () => void }) {
  const theme = useTheme();
  const img = place.images?.[0];

  return (
    <Animated.View entering={FadeIn.duration(250)} exiting={FadeOut.duration(150)}>
      <Card
        mode="elevated"
        style={{ marginHorizontal: 16, marginVertical: 8 }}
        onPress={onPress}
      >
        {img ? (
          <Image
            source={typeof img === 'string' ? { uri: img } : img}
            style={{ width: '100%', height: 160, borderTopLeftRadius: 12, borderTopRightRadius: 12 }}
            resizeMode="cover"
          />
        ) : (
          <View
            style={{
              width: '100%',
              height: 160,
              backgroundColor: theme.colors.background,
              justifyContent: 'center',
              alignItems: 'center',
              borderTopLeftRadius: 12,
              borderTopRightRadius: 12,
            }}
          >
            <Text style={{ color: theme.colors.muted }}>No image</Text>
          </View>
        )}
        <Card.Content style={{ paddingVertical: 12 }}>
          <Text variant="titleMedium">{place.name}</Text>
          <Text variant="bodyMedium" style={{ color: theme.colors.muted }}>
            {place.category} • {place.district}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
            <IconButton icon="star" size={18} iconColor="#F59E0B" />
            <Text variant="bodyMedium">{place.rating.toFixed(1)}</Text>
            {place.price ? (
              <Text variant="bodyMedium" style={{ marginLeft: 12, color: theme.colors.muted }}>
                {place.price}
              </Text>
            ) : null}
          </View>
          <Text numberOfLines={2} style={{ marginTop: 8 }}>
            {place.description}
          </Text>
        </Card.Content>
      </Card>
    </Animated.View>
  );
}
