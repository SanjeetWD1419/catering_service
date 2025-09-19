// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAtYrocLl_daAkaoudWdFY2oEruwB1tHvs",
  authDomain: "catering-service-1419.firebaseapp.com",
  projectId: "catering-service-1419",
  storageBucket: "catering-service-1419.firebasestorage.app",
  messagingSenderId: "510496067302",
  appId: "1:510496067302:web:9cad5fe2180e2e250e3527",
  measurementId: "G-6D2BBQMRQL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);