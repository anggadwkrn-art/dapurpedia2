import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth, db } from '../firebaseConfig';
import { doc, setDoc, arrayUnion, arrayRemove } from 'firebase/firestore';

// Pemanggilan Komponen Bersih
import FoodCard from '../components/FoodCard';
import DetailModal from './DetailModal';
import LogoDapurPedia from '../components/LogoDapurPedia';

export default function BerandaScreen({ favorites, userEmail }) {
  const [currentTab, setCurrentTab] = useState('manis');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [meals, setMeals] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  
  // State modal detail resep
  const [selectedFood, setSelectedFood] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [loadingRecipe, setLoadingRecipe] = useState(false);

  // Pemetaan Kategori Rasa ke Live API
  const categoriesMap = { 
    manis: 'Dessert', 
    asin: 'Chicken', 
    seafood: 'Seafood', 
    pedas: 'Beef' 
  };

  // Ambil Data Beranda secara Live dari API Dunia
  useEffect(() => {
    if (showFavoritesOnly) return;
    
    const fetchMeals = async () => {
      setLoading(true);
      try {
        const cat = categoriesMap[currentTab];
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`);
        const data = await res.json();
        
        let fetchedMeals = data.meals || [];

        if (currentTab === 'pedas') {
          fetchedMeals = fetchedMeals.map(meal => ({
            ...meal,
            strMeal: meal.strMeal.includes('Spicy') || meal.strMeal.includes('Curry') 
              ? meal.strMeal 
              : `${meal.strMeal} (Spicy Hot)`
          }));
        }

        setMeals(fetchedMeals);
      } catch (err) {
        console.log("Gagal memuat resep dari API:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, [currentTab, showFavoritesOnly]);

  // Handler Klik Kartu Makanan untuk Membuka Detail Resep
  const handleOpenRecipe = async (id, name, thumb) => {
    setModalVisible(true);
    setLoadingRecipe(true);
    setSelectedFood({ id, nama: name, gambar: thumb, resep: '', kategori: currentTab });

    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      const data = await res.json();
      if (data.meals && data.meals[0]) {
        let instructionText = data.meals[0].strInstructions;
        
        if (currentTab === 'pedas') {
          instructionText = "🔥 TIPS PEDAS NUSANTARA:\nTambahkan irisan Cabai Rawit Merah atau Sambal Ulek sesuai selera saat proses menumis bumbu agar rasa pedasnya makin nampol!\n\n" + instructionText;
        }

        setSelectedFood(prev => ({ ...prev, resep: instructionText }));
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoadingRecipe(false);
    }
  };

  // Sinkronisasi Data Favorit Ke Firestore Cloud
  const toggleFavorite = async (foodItem) => {
    const docRef = doc(db, "user_favorites", userEmail);
    const isFav = favorites.some(f => f.id === foodItem.id);
    try {
      if (isFav) {
        await setDoc(docRef, { items: arrayRemove(foodItem) }, { merge: true });
      } else {
        await setDoc(docRef, { items: arrayUnion(foodItem) }, { merge: true });
      }
    } catch (err) {
      console.log(err);
    }
  };

  // Fungsi Filter Pencarian Live
  const filteredMeals = (showFavoritesOnly ? favorites : meals).filter(m => {
    const title = m.strMeal || m.nama || '';
    return title.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* BANNER WELCOME */}
      <View style={styles.heroBanner}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <LogoDapurPedia size={45} /> 
          
          <View>
            {/* Teks sapaan yang sudah disesuaikan agar tidak melenceng terlalu ke atas */}
            <Text style={styles.userTag}>Halo sobat dapur, {userEmail.split('@')[0]} 👋</Text>
            <Text style={styles.headline}>DapurPedia</Text>
          </View>
        </View>
        
        <TouchableOpacity style={styles.logoutBtn} onPress={() => signOut(auth)}>
          <Text style={styles.logoutTxt}>Keluar</Text>
        </TouchableOpacity>
      </View>

      {/* SEARCH BOX */}
      <View style={styles.searchContainer}>
        <TextInput style={styles.searchInput} placeholder="Cari resep makanan favoritmu..." value={searchQuery} onChangeText={setSearchQuery} />
      </View>

      {/* NAVIGASI UTAMA BERANDA VS FAVORIT */}
      <View style={styles.mainNav}>
        <TouchableOpacity style={[styles.navBtn, !showFavoritesOnly && styles.navBtnActive]} onPress={() => { setShowFavoritesOnly(false); setSearchQuery(''); }}>
          <Text style={{ color: !showFavoritesOnly ? '#fff' : '#e74c3c', fontWeight: 'bold' }}>Eksplor Menu</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, showFavoritesOnly && styles.navBtnActive]} onPress={() => { setShowFavoritesOnly(true); setSearchQuery(''); }}>
          <Text style={{ color: showFavoritesOnly ? '#fff' : '#e74c3c', fontWeight: 'bold' }}>Favoritku ({favorites.length})</Text>
        </TouchableOpacity>
      </View>

      {/* TAB SUB-KATEGORI SENSASI RASA */}
      {!showFavoritesOnly && (
        <View style={styles.catContainer}>
          {['manis', 'asin', 'seafood', 'pedas'].map(t => (
            <TouchableOpacity key={t} style={[styles.catTab, currentTab === t && styles.catTabActive]} onPress={() => setCurrentTab(t)}>
              <Text style={[styles.catText, currentTab === t && styles.catTextActive]}>
                {t === 'manis' ? 'MANIS' : t === 'asin' ? 'ASIN' : t === 'seafood' ? 'SEAFOOD' : 'PEDAS'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* GRID DAFTAR RESEP MAKANAN */}
      <Text style={styles.sectionTitle}>
        {showFavoritesOnly ? 'Koleksi Favorit Kamu' : `Rekomendasi Menu Rasa: ${currentTab.toUpperCase()}`}
      </Text>
      
      {loading ? (
        <ActivityIndicator size="large" color="#e74c3c" style={{ marginTop: 40 }} />
      ) : (
        <View style={styles.grid}>
          {filteredMeals.map(item => (
            <FoodCard 
              key={item.idMeal || item.id} 
              item={item} 
              isFavorite={favorites.some(f => f.id === (item.idMeal || item.id))}
              onPress={() => handleOpenRecipe(item.idMeal || item.id, item.strMeal || item.nama, item.strMealThumb || item.gambar)} 
            />
          ))}
        </View>
      )}

      {/* MODAL DETAIL RESEP */}
      <DetailModal 
        visible={modalVisible} food={selectedFood} loading={loadingRecipe} 
        onClose={() => setModalVisible(false)} onFavPress={toggleFavorite}
        isFav={selectedFood && favorites.some(f => f.id === selectedFood.id)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // 🌟 PEMBERIAN PADDING TOP AGAR TURUN DAN LEBIH ESTETIK DI HP ATAU BROWSER
  container: { paddingHorizontal: 24, paddingTop: 45, paddingBottom: 24, backgroundColor: '#f9f9fb', maxWidth: 800, marginHorizontal: 'auto', width: '100%' },
  heroBanner: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  userTag: { fontSize: 13, color: '#7f8c8d', fontWeight: '600', lineHeight: 18 },
  headline: { fontSize: 24, fontWeight: '800', color: '#e74c3c', marginTop: 1, lineHeight: 28 },
  logoutBtn: { backgroundColor: '#2c3e50', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 10 },
  logoutTxt: { color: '#fff', fontSize: 12, fontWeight: '700' },
  searchContainer: { marginBottom: 20 },
  searchInput: { backgroundColor: '#fff', padding: 14, borderRadius: 14, borderWidth: 1, borderColor: '#e1e8ed', fontSize: 14 },
  mainNav: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  navBtn: { flex: 1, padding: 14, borderRadius: 12, alignItems: 'center', borderWidth: 2, borderColor: '#e74c3c' },
  navBtnActive: { backgroundColor: '#e74c3c' },
  catContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, gap: 5 },
  catTab: { flex: 1, paddingVertical: 12, backgroundColor: '#fff', borderRadius: 16, alignItems: 'center', borderWidth: 1, borderColor: '#e1e8ed' },
  catTabActive: { backgroundColor: '#e74c3c', borderColor: '#e74c3c' },
  catText: { fontSize: 12, fontWeight: '700', color: '#7f8c8d' },
  catTextActive: { color: '#fff' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#2c3e50', marginBottom: 15 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }
});