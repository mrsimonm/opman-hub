/* Firebase Web App config for Op Man Hub (needs its own Firebase project, separate from Stats Hub and Geology Hub).
   These values are public by design; access is protected by Firestore rules and authorized domains.
   While apiKey is empty, Op Man Hub runs locally using browser storage only (no Google sign-in). */
window.FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
