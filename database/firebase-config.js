// TinkerCad Ulagam — Firebase Configuration
// Replace the placeholder values below with your actual Firebase project credentials.

const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "tinkercad-ulagam.firebaseapp.com",
  projectId:         "tinkercad-ulagam",
  storageBucket:     "tinkercad-ulagam.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId:             "YOUR_APP_ID",
  measurementId:     "YOUR_MEASUREMENT_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
firebase.analytics();

const db      = firebase.firestore();
const auth    = firebase.auth();
const storage = firebase.storage();

export { db, auth, storage };
