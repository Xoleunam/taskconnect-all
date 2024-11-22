// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getMessaging , getToken} from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyC8QyQZZdAEk1ONd-WCR-b7Ql-8YgsGNG4",
  authDomain: "test-push-61475.firebaseapp.com",
  projectId: "test-push-61475",
  storageBucket: "test-push-61475.firebasestorage.app",
  messagingSenderId: "305277803960",
  appId: "1:305277803960:web:38dc962a6b48bc9a7a034d",
  measurementId: "G-1SM8MHT3GF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const messaging = getMessaging(app);