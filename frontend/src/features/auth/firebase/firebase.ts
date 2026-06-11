
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

export const firebaseConfig = {
  apiKey: "AIzaSyDi06vQ202mnzASkV6T9_JPINSGZ_n2Hz4",
  authDomain: "piyush-52a09.firebaseapp.com",
  projectId: "piyush-52a09",
  storageBucket: "piyush-52a09.firebasestorage.app",
  messagingSenderId: "752998079336",
  appId: "1:752998079336:web:727501592ab731841554dd",
  measurementId: "G-LS8HX4F7TM"
};

export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
