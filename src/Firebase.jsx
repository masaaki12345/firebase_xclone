import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD7RQRVYs5i1uTX3pQbKGETdIpxaRjmaS0",
  authDomain: "xclone-5d083.firebaseapp.com",
  projectId: "xclone-5d083",
  storageBucket: "xclone-5d083.firebasestorage.app",
  messagingSenderId: "318129811833",
  appId: "1:318129811833:web:ef3a598c8efd2c4448ffa8"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export default db;