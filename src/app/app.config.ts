import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import{ provideDatabase, getDatabase } from '@angular/fire/database';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes), provideClientHydration(withEventReplay()),
    provideFirebaseApp(() => initializeApp({
      apiKey: "AIzaSyDffaV_rtnAw438xfz91m3HaCA8zObaICo",
      authDomain: "borrar1-2a0bf.firebaseapp.com",
      databaseURL: "https://borrar1-2a0bf-default-rtdb.firebaseio.com",
      projectId: "borrar1-2a0bf",
      storageBucket: "borrar1-2a0bf.firebasestorage.app",
      messagingSenderId: "596359231117",
      appId: "1:596359231117:web:2fbca2596571fe08f594c4",
    })),
    //provideFirestore(() => getFirestore()),
    provideDatabase(() => getDatabase()),
  ]
};
