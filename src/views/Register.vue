<template>
  <div class="container">
    <h1>Créer un compte</h1>
    <form @submit.prevent="registerUser">
      <input 
        type="email"
        v-model="email"
        placeholder="Email universitaire @uca.ac.ma"
        required
      />
      <input 
        type="password"
        v-model="password"
        placeholder="Mot de passe"
        required
      />
      <button type="submit">S'inscrire</button>
    </form>
    <p>
      Déjà un compte ?
      <router-link to="/login">Connexion</router-link>
    </p>
  </div>
</template>

<script>
import { auth } from "../firebase/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

export default {
  data() {
    return {
      email: "",
      password: "",
    };
  },
  methods: {
    async registerUser() {
      if (!this.email.endsWith("@uca.ac.ma")) {
        alert("Vous devez utiliser un email universitaire @uca.ac.ma");
        return;
      }
      try {
        await createUserWithEmailAndPassword(auth, this.email, this.password);
        this.$router.push("/");
      } catch (error) {
        alert("Erreur lors de l'inscription : " + error.message);
      }
    }
  }
};
</script>

<style>
.container {
  max-width: 400px;
  margin: 40px auto;
  text-align: center;
}
input {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
}
button {
  width: 100%;
  padding: 12px;
  background: #43a047;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
button:hover {
  background-color: #2e7d32;
}
</style>
