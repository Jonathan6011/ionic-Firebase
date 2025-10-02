import { Injectable } from '@angular/core';
import { Auth,sendPasswordResetEmail,createUserWithEmailAndPassword,signOut,GoogleAuthProvider,signInWithPopup } from '@angular/fire/auth';
import { signInWithEmailAndPassword } from 'firebase/auth';
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private auth:Auth) { }


  //metodo de login =  email e senha 
  login(email:string, senha:string){
    return signInWithEmailAndPassword(this.auth,email,senha);
  }

  // cadastra novo usuario = email e senha 

  regsiter(email:string, senha: string){
    return createUserWithEmailAndPassword(this.auth,email,senha);
  }

  // metoso de logout 
  logout(){
    return signOut(this.auth)
  }
  // metodo de login por google = email e senha 
  loginWhithGoogle(){
    const provider  =  new GoogleAuthProvider();
    return signInWithPopup(this.auth,provider)
  }
}
