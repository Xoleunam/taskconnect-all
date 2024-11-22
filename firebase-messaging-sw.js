importScripts('https://www.gstatic.com/firebasejs/11.0.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/11.0.2/firebase-messaging-compat.js');


const firebaseConfig = {
  apiKey: "AIzaSyC8QyQZZdAEk1ONd-WCR-b7Ql-8YgsGNG4",
  authDomain: "test-push-61475.firebaseapp.com",
  projectId: "test-push-61475",
  storageBucket: "test-push-61475.firebasestorage.app",
  messagingSenderId: "305277803960",
  appId: "1:305277803960:web:38dc962a6b48bc9a7a034d",
  measurementId: "G-1SM8MHT3GF"
};

const app = firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging(app);

messaging.onBackgroundMessage(payload => {
    console.log('Recibiendo mensaje en segundo plano')
    const tituloNotificacion = payload.notification.title;
    const option ={
        body: payload.notification.body,
        icon: './img/40.png'
    }
    self.registration.showNotification(tituloNotificacion, option)
})