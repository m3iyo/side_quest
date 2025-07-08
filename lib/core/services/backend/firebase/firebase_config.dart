import 'package:firebase_core/firebase_core.dart';
import 'package:flutter/foundation.dart';

Future initFirebase() async {
  if (kIsWeb) {
    await Firebase.initializeApp(
        options: const FirebaseOptions(
            apiKey: "AIzaSyAbZpcQT1Tq9QdtBd0a_rYfVIJiJosonG0",
            authDomain: "sidequest-b36ab.firebaseapp.com",
            projectId: "sidequest-b36ab",
            storageBucket: "sidequest-b36ab.appspot.com",
            messagingSenderId: "388767313636",
            appId: "1:388767313636:web:585d160a3e1da7f007c6f1"));
  } else {
    await Firebase.initializeApp();
  }
}

