import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {
  getAnalytics,
  isSupported as isAnalyticsSupported,
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyAIT5Xohs_Ok4QYWNvavtcrdv2PAJaCftY",
  authDomain: "abdullah-salman-website.firebaseapp.com",
  projectId: "abdullah-salman-website",
  storageBucket: "abdullah-salman-website.firebasestorage.app",
  messagingSenderId: "463356543343",
  appId: "1:463356543343:web:a2304b3fec9c772c2c289a",
  measurementId: "G-2HB2WVGPJB",
};

const app = initializeApp(firebaseConfig);

isAnalyticsSupported()
  .then((supported) => {
    if (supported) {
      getAnalytics(app);
    }
  })
  .catch(() => {
    // Ignore analytics initialization failures in unsupported environments.
  });
