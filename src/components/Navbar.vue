<template>
  <nav class="navbar">
    <h2 class="logo">ENSA SAFI Votes</h2>

    <div class="menu">
      <button @click="logout">Logout</button>
    </div>
  </nav>
</template>

<script>
import { auth } from "../firebase/firebase";
import { signOut } from "firebase/auth";

export default {
  name: "Navbar",

  methods: {
    async logout() {
      try {
        await signOut(auth);

        this.$router.push("/login");
      } catch (error) {
        alert("Erreur lors de la déconnexion");
      }
    }
  }
};
</script>

<style>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 30px;
  background-color: #1e88e5;
  color: white;
}

.logo {
  font-size: 24px;
  font-weight: bold;
}

button {
  background-color: #e53935;
  padding: 8px 16px;
  border: none;
  color: white;
  border-radius: 6px;
  cursor: pointer;
}
button:hover {
  opacity: 0.8;
}
</style>
