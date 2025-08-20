import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDwVPXoPIW4qYAOSjm40umbBhqYt_31UP4",
  authDomain: "recipeapp-aa1b2.firebaseapp.com",
  projectId:  "recipeapp-aa1b2",
  storageBucket: "recipeapp-aa1b2.firebasestorage.app",
  messagingSenderId:  "696759584236",
  appId: "1:696759584236:web:80449ae8f2cf00cdb76cc9"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
