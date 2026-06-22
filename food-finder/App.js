import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { auth, db } from './src/firebaseConfig';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot, setDoc, getDoc } from 'firebase/firestore';

// Mengimpor halaman terpisah
import LoginScreen from './src/pages/LoginScreen';
import BerandaScreen from './src/pages/BerandaScreen';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setIsLoggedIn(true);
        setUserEmail(currentUser.email);
        
        const docRef = doc(db, "user_favorites", currentUser.email);

        try {
          // 🌟 OTOMATISASI DATA LOGIN: Cek apakah dokumen user sudah ada di Firebase
          const docSnapCheck = await getDoc(docRef);
          if (!docSnapCheck.exists()) {
            // Jika belum ada, buatkan dokumen baru secara otomatis saat login sukses
            await setDoc(docRef, { items: [] }, { merge: true });
          }
        } catch (error) {
          console.log("Gagal menginisialisasi data pengguna di Firestore:", error);
        }

        // Membaca database favorit secara real-time
        const unsubscribeSnapshot = onSnapshot(docRef, (docSnap) => {
          if (docSnap.exists()) {
            setFavorites(docSnap.data().items || []);
          } else {
            setFavorites([]);
          }
          setInitializing(false);
        }, () => setInitializing(false));

        return () => unsubscribeSnapshot();
      } else {
        setIsLoggedIn(false);
        setUserEmail('');
        setFavorites([]);
        setInitializing(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  if (initializing) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#e74c3c" />
      </View>
    );
  }

  return isLoggedIn ? (
    <BerandaScreen favorites={favorites} userEmail={userEmail} />
  ) : (
    <LoginScreen />
  );
}