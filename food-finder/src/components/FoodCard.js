import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';

export default function FoodCard({ item, onPress, isFavorite }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <Image source={{ uri: item.strMealThumb || item.gambar }} style={styles.cardImage} />
      {isFavorite && <View style={styles.favBadge}><Text style={{fontSize: 12}}>❤️</Text></View>}
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={1}>{item.strMeal || item.nama}</Text>
        <Text style={styles.clickHint}>Lihat Resep ➔</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    width: '47%',
    minWidth: 160,
    marginBottom: 15,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#f0f0f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    position: 'relative'
  },
  cardImage: { width: '100%', height: 140, backgroundColor: '#eaeeede' },
  favBadge: { position: 'absolute', top: 10, right: 10, backgroundColor: '#fff', padding: 6, borderRadius: 20, elevation: 3 },
  cardContent: { padding: 12 },
  cardTitle: { fontSize: 14, fontWeight: '700', color: '#2d3436', marginBottom: 4 },
  clickHint: { fontSize: 11, color: '#e74c3c', fontWeight: '600' }
});