import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import LogoDapurPedia from '../components/LogoDapurPedia';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);

  const handleAuth = async () => {
    if (!email || !password) {
      alert("Harap isi semua kolom, bes!");
      return;
    }
    setLoading(true);
    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password);
        setIsRegister(false);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.windowBackground}>
      <View style={styles.cardContainer}>
        
        {/* 🌟 LOGO BARU DI ATAS DENGAN UKURAN PROPORSIONAL */}
        <LogoDapurPedia size={90} />
        
        {/* NAMA BRAND BARU */}
        <Text style={styles.brandText}>DapurPedia</Text>
        <Text style={styles.sloganText}>
          {isRegister ? 'Daftar Akun Baru' : 'Selamat Datang Kembali!'}
        </Text>

        {/* KOLOM INPUT MINIMALIS ASLI */}
        <View style={styles.inputArea}>
          <TextInput 
            style={styles.fieldInput} 
            placeholder="Alamat Email" 
            placeholderTextColor="#a0a0a0"
            value={email} 
            onChangeText={setEmail}
            autoCapitalize="none"
          />
          <TextInput 
            style={styles.fieldInput} 
            placeholder="Kata Sandi" 
            placeholderTextColor="#a0a0a0"
            secureTextEntry 
            value={password} 
            onChangeText={setPassword}
            autoCapitalize="none"
          />
        </View>

        {/* TOMBOL MERAH ORISINAL */}
        <TouchableOpacity style={styles.primaryBtn} onPress={handleAuth} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.primaryBtnTxt}>
              {isRegister ? 'DAFTAR AKUN' : 'MASUK KE BERANDA'}
            </Text>
          )}
        </TouchableOpacity>

        {/* LINK SWITCH MODE BAWAHAN */}
        <TouchableOpacity style={styles.switchModeBtn} onPress={() => setIsRegister(!isRegister)}>
          <Text style={styles.switchModeTxt}>
            {isRegister ? 'Sudah punya akun? Masuk di sini' : 'Belum punya akun? Daftar di sini'}
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Tetap mempertahankan background luar abu-abu sangat muda/putih bersih yang elegan
  windowBackground: { flex: 1, backgroundColor: '#f5f6fa', justifyContent: 'center', alignItems: 'center', padding: 24 },
  
  // Card kontainer putih bersih dengan lengkungan lembut khas aplikasi modern kamu
  cardContainer: { backgroundColor: '#FFFFFF', borderRadius: 24, paddingHorizontal: 36, paddingVertical: 40, width: '100%', maxWidth: 380, alignItems: 'center', borderOpacity: 0.05, borderWidth: 1, borderColor: '#eaeaea' },
  
  // Tipografi teks brand DapurPedia
  brandText: { fontSize: 26, fontWeight: 'bold', color: '#e74c3c', marginTop: 12, letterSpacing: -0.5 },
  sloganText: { fontSize: 13, color: '#7f8c8d', marginTop: 4, marginBottom: 28 },
  
  // Layout area form inputan
  inputArea: { width: '100%', gap: 12, marginBottom: 18 },
  
  // Style kolom input abu-abu halus persis seperti aslinya
  fieldInput: { backgroundColor: '#f1f2f6', paddingVertical: 14, paddingHorizontal: 16, borderRadius: 12, fontSize: 14, color: '#2c3e50', width: '100%' },
  
  // Tombol utama warna merah orisinal yang sangat ikonik
  primaryBtn: { backgroundColor: '#e74c3c', width: '100%', paddingVertical: 15, borderRadius: 12, alignItems: 'center', shadowColor: '#e74c3c', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8 },
  primaryBtnTxt: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14, letterSpacing: 0.5 },
  
  // Teks navigasi bawah card
  switchModeBtn: { marginTop: 22 },
  switchModeTxt: { color: '#2980b9', fontSize: 13, fontWeight: '500' }
});