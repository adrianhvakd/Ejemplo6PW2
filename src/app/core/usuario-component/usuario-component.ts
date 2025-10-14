
import { Component, inject } from '@angular/core';
import { Database, ref, set } from '@angular/fire/database';
import { collection, collectionData, Firestore } from '@angular/fire/firestore';
//import { Database, getDatabase, ref, set } from 'firebase/database';
import { v4 as uuidv4 } from 'uuid';

interface Item 
{ 
  name: string; 
  ci: string,
}

@Component({
  selector: 'app-usuario-component',
  imports: [],
  templateUrl: './usuario-component.html',
  styleUrl: './usuario-component.css'
})
export class UsuarioComponent {
  private db = inject(Database);
  // private itemCollection = collection(this.firestore, 'items');
  // public item$ = collectionData<Item|any>(this.itemCollection);

  add(){
    //const db = getDatabase();
    set(ref(this.db, 'users/' + uuidv4()),{
      username: 'juanito',
      ci : '12345678'
    });
    alert('agregado');
  }
}
