import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
} from 'firebase/firestore';

// your firebase credentials
const firebaseConfig = {
  apiKey: 'AIzaSyBX4m-FRI8_Ob-P6tY6K16WlfO94vRHqCk',
  authDomain: 'toko-kit-sg.firebaseapp.com',
  projectId: 'toko-kit-sg',
  storageBucket: 'toko-kit-sg.appspot.com',
  messagingSenderId: '452001802623',
  appId: '1:452001802623:web:95289570d884915a55924a',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);

// ✅ Auth
export const auth = getAuth(app);

// ✅ Firestore (disable offline cache & listeners)
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager(),
  }),
});
import { getStorage } from 'firebase/storage';
