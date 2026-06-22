import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Modal, Image, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';

export default function DetailModal({ visible, food, onClose, loading, onFavPress, isFav }) {
  const [displayedRecipe, setDisplayedRecipe] = useState('');
  const [isTranslated, setIsTranslated] = useState(false);
  const [translating, setTranslating] = useState(false);

  // Set ulang tampilan resep ke aslinya setiap kali modal dibuka dengan menu baru
  useEffect(() => {
    if (visible && food) {
      // Mengakomodasi kunci 'resep' atau 'strInstructions' dari API
      setDisplayedRecipe(food.resep || food.strInstructions || '');
      setIsTranslated(false);
    }
  }, [visible, food]);

  // Fungsi translasi pintar baris demi baris
  const handleTranslate = async () => {
    const originalRecipe = food.resep || food.strInstructions || '';
    
    if (isTranslated) {
      setDisplayedRecipe(originalRecipe);
      setIsTranslated(false);
      return;
    }

    setTranslating(true);
    try {
      const lines = originalRecipe.split('\n').filter(line => line.trim() !== '');
      const translatedLines = [];

      for (let line of lines) {
        if (line.length > 5) {
          const encodedText = encodeURIComponent(line.trim());
          const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodedText}&langpair=en|id`);
          const data = await res.json();
          
          if (data.responseData && data.responseData.translatedText) {
            translatedLines.push(data.responseData.translatedText);
          } else {
            translatedLines.push(line);
          }
        } else {
          translatedLines.push(line);
        }
      }

      setDisplayedRecipe(translatedLines.join('\n\n'));
      setIsTranslated(true);
    } catch (err) {
      console.log("Gagal menerjemahkan:", err);
      alert("Koneksi server translator sedang sibuk. Menampilkan teks asli.");
    } finally {
      setTranslating(false);
    }
  };

  if (!food) return null;

  // 🌟 SOLUSI GAMBAR: Menggunakan fallback jika 'food.gambar' kosong, baca 'food.strMealThumb'
  const imageUri = food.gambar || food.strMealThumb || 'https://via.placeholder.com/300';
  
  // 🌟 SOLUSI KATEGORI: Menggunakan fallback aman agar tidak crash jika diakses via menu Favorit
  const kategoriNama = food.kategori || food.strCategory || 'Umum';

  return (
    <Modal animationType="slide" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.window}>
          {/* Gambar sekarang dijamin aman dan muncul */}
          <Image source={{ uri: imageUri }} style={styles.heroImage} />
          
          <TouchableOpacity style={styles.backArrow} onPress={onClose}>
            <Text style={styles.backTxt}>✕</Text>
          </TouchableOpacity>
          
          <ScrollView contentContainerStyle={styles.scrollContent}>
            {/* Mengakomodasi properti nama alternatif */}
            <Text style={styles.title}>{food.nama || food.strMeal}</Text>
            <Text style={styles.categoryBadge}>🏷️ Kategori: {kategoriNama.toUpperCase()}</Text>
            
            <View style={styles.divider} />
            
            <View style={styles.recipeHeaderRow}>
              <Text style={styles.sectionHeader}>📖 Langkah & Instruksi Memasak</Text>
              
              <TouchableOpacity 
                style={[styles.translateInlineBtn, isTranslated && styles.translateInlineBtnActive]} 
                onPress={handleTranslate}
                disabled={translating}
              >
                {translating ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text style={styles.translateInlineTxt}>
                    {isTranslated ? '🇺🇸 Bahasa Inggris' : '🇮🇩 Terjemahkan'}
                  </Text>
                )}
              </TouchableOpacity>
            </View>
            
            {loading ? (
              <ActivityIndicator size="large" color="#e74c3c" style={{ marginTop: 20 }} />
            ) : (
              <Text style={styles.recipeText}>
                {displayedRecipe || "Resep tidak tersedia untuk menu ini."}
              </Text>
            )}
          </ScrollView>

          <View style={styles.actionArea}>
            <TouchableOpacity style={[styles.favBtn, isFav && styles.favBtnActive]} onPress={() => onFavPress(food)}>
              <Text style={styles.favBtnText}>
                {isFav ? '💔 Hapus dari Daftar Favorit' : '❤️ Simpan ke Daftar Favorit'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.6)', justifyContent: 'flex-end' },
  window: { backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28, height: '85%', overflow: 'hidden' },
  heroImage: { width: '100%', height: 240 },
  backArrow: { position: 'absolute', top: 15, right: 15, backgroundColor: 'rgba(250,250,250,0.9)', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', zIndex: 10 },
  backTxt: { fontWeight: 'bold', color: '#333', fontSize: 14 },
  scrollContent: { padding: 24 },
  title: { fontSize: 24, fontWeight: '800', color: '#2c3e50', marginBottom: 8 },
  categoryBadge: { fontSize: 12, color: '#7f8c8d', fontWeight: '600', backgroundColor: '#f1f2f6', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  divider: { height: 1, backgroundColor: '#f1f2f6', marginVertical: 18 },
  recipeHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionHeader: { fontSize: 16, fontWeight: '700', color: '#2c3e50' },
  translateInlineBtn: { backgroundColor: '#2980b9', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20 },
  translateInlineBtnActive: { backgroundColor: '#27ae60' },
  translateInlineTxt: { color: '#fff', fontSize: 11, fontWeight: '700' },
  recipeText: { fontSize: 14, color: '#2c3e50', lineHeight: 24, textAlign: 'justify' },
  actionArea: { padding: 16, borderTopWidth: 1, borderTopColor: '#f1f2f6', backgroundColor: '#fff' },
  favBtn: { backgroundColor: '#e74c3c', padding: 16, borderRadius: 14, alignItems: 'center' },
  favBtnActive: { backgroundColor: '#34495e' },
  favBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 }
});