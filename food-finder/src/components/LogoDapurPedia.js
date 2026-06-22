import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

export default function LogoDapurPedia({ size = 140 }) {
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} viewBox="0 0 200 200" fill="none">
        {/* Lingkaran Luar Kuning Mustard Ceria */}
        <Circle cx="100" cy="100" r="85" fill="#F1C40F" />
        
        {/* Lingkaran Dalam Putih Bersih */}
        <Circle cx="100" cy="100" r="73" fill="#FFFFFF" />
        
        {/* Ikon Topi Koki Merah Cerah */}
        {/* Bagian Mengembang Atas Topi */}
        <Path 
          d="M70 100 C50 100, 50 70, 75 70 C75 50, 100 45, 110 65 C120 45, 145 50, 145 70 C170 70, 170 100, 150 100 Z" 
          fill="#E74C3C" 
        />
        
        {/* Bagian Dudukan Bawah Topi */}
        <Path 
          d="M73 95 H147 V125 C147 135, 130 138, 110 138 C90 138, 73 135, 73 125 Z" 
          fill="#E74C3C" 
        />

        {/* Garis Pembatas Dudukan Topi (Aksen Gelap Tipis) */}
        <Path 
          d="M73 102 H147" 
          stroke="#C0392B" 
          strokeWidth="4" 
          strokeLinecap="round" 
        />
        
        {/* Efek Lidah Senyuman Kelezatan (Kuning Emas) di Atas Topi */}
        <Path 
          d="M93 120 Q100 128 107 120 Q105 117 100 120" 
          fill="#F1C40F" 
          stroke="#C0392B"
          strokeWidth="2"
        />
      </Svg>
    </View>
  );
}