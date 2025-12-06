<template>
  <div>
    <Navbar />
    <h1 class="title">Événements ENSA Safi</h1>
    <div class="events-container">
      <EventCard
        v-for="event in events"
        :key="event.id"
        :event="event"
      />
    </div>
  </div>
</template>

<script>
import Navbar from "./Navbar.vue";
import EventCard from "./EventCard.vue";
import { db } from "../firebase/firebase";
import { collection, onSnapshot } from "firebase/firestore";

export default {
  name: "EventList",
  components: { Navbar, EventCard },

  data() {
    return {
      events: []
    };
  },

  mounted() {
    const eventsRef = collection(db, "Events"); 
    onSnapshot(eventsRef, (snapshot) => {
      this.events = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      console.log("Events loaded:", this.events);
    });
  }
};
</script>
