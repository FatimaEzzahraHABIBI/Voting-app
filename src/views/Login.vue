<template>
  <div class="container">
    <h1>Connexion</h1>
    <form @submit.prevent="loginUser">
      <input type="email" v-model="email" placeholder="Email universitaire" required />
      <input type="password" v-model="password" placeholder="Mot de passe" required />
      <button type="submit">Se connecter</button>
    </form>
    <p>Pas encore inscrit ? <router-link to="/register">Créer un compte</router-link></p>
  </div>
</template>

<script>
import { auth } from "../firebase/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default {
  data() {
    return { email: "", password: "" };
  },
  methods: {
    async loginUser() {
      try {
        await signInWithEmailAndPassword(auth, this.email, this.password);
        this.$router.push("/");
      } catch {
        alert("Email ou mot de passe incorrect");
      }
    }
  }
};
</script>

<style>
.container {
  max-width: 400px;
  margin: 40px auto;
  padding: 2rem;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  text-align: center;
}
input {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 1rem;
}
input:focus {
  border-color: #1e88e5;
  outline: none;
}
button {
  width: 100%;
  padding: 12px;
  background: #1e88e5;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
}
button:hover {
  background-color: #1565c0;
}
p {
  margin-top: 1rem;
  font-size: 0.9rem;
}
p a {
  color: #1e88e5;
  font-weight: bold;
  text-decoration: none;
}
p a:hover {
  text-decoration: underline;
}
</style>
