<template>
  <div class="card">
    <img :src="event.img" alt="Event Image" class="event-img" />

    <h2>{{ event.title }}</h2>
    <p>{{ event.description }}</p>

    <small>{{ formatDate(event.date) }}</small>

    <p v-if="event.isFree"><strong>Gratuit</strong></p>
    <p v-else-if="event.Price"><strong>Prix :</strong> {{ event.Price }} DH</p>

    <div class="votes">
      <button @click="submitVote('yes')">👍 Yes ({{ event.yesVotes }})</button>
      <button @click="submitVote('no')">👎 No ({{ event.noVotes }})</button>
    </div>
  </div>
</template>

<script>
import { auth, db } from "../firebase/firebase";
import { collection, addDoc, updateDoc, doc, increment, query, where, getDocs } from "firebase/firestore";

export default {
  name: "EventCard",
  props: ["event"],

  methods: {
    formatDate(d) {
      return d.toDate().toLocaleString();
    },
    async hasVoted() {
      const q = query(
        collection(db, "Votes"),
        where("eventId", "==", this.event.id),
        where("userId", "==", auth.currentUser.uid)
      );
      const snap = await getDocs(q);
      return !snap.empty;
    },

    async submitVote(type) {
      if (!auth.currentUser) {
        alert("Vous devez être connecté pour voter !");
        return;
      }

      if (await this.hasVoted()) {
        alert("Vous avez déjà voté pour cet événement !");
        return;
      }

      const userId = auth.currentUser.uid;
      await addDoc(collection(db, "Votes"), {
        eventId: this.event.id,
        userId,
        vote: type,
        createdAt: new Date()
      });
      const eventRef = doc(db, "Events", this.event.id);
      if (type === "yes") {
        await updateDoc(eventRef, { yesVotes: increment(1) });
      } else {
        await updateDoc(eventRef, { noVotes: increment(1) });
      }
    }
  }
};
</script>


<style>
.card {
  width: 320px;
  padding: 15px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 4px 12px #0002;
  text-align: center;
}

.event-img {
  width: 100%;
  border-radius: 10px;
  margin-bottom: 10px;
}

.votes {
  margin-top: 10px;
}

.votes button {
  margin: 5px;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.votes button:first-child {
  background-color: #43a047;
  color: white;
}

.votes button:last-child {
  background-color: #e53935;
  color: white;
}
</style>
