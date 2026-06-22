import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyA2WVVWO2U4aaRcJpRmi8JlpLIfeloVLn8",
  authDomain: "foodfinder-95b5d.firebaseapp.com",
  projectId: "foodfinder-95b5d",
  storageBucket: "foodfinder-95b5d.firebasestorage.app",
  messagingSenderId: "130148645538",
  appId: "1:130148645538:web:34250a181ac236e920b5fb",
  measurementId: "G-WT792ZKXJ1"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);