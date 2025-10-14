import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// const firebaseConfig = {
//   apiKey: "AIzaSyDffaV_rtnAw438xfz91m3HaCA8zObaICo",
//   authDomain: "borrar1-2a0bf.firebaseapp.com",
//   projectId: "borrar1-2a0bf",
//   storageBucket: "borrar1-2a0bf.firebasestorage.app",
//   messagingSenderId: "596359231117",
//   appId: "1:596359231117:web:2fbca2596571fe08f594c4",
// };

// const app = initializeApp(firebaseConfig);
// export const database = getDatabase(app);

@Component({
  selector: 'app-root', 
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ejemplo6-dbfirebase');
}
