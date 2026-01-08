<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUsersStore } from '../stores/users.store'
import WeatherBadge from './WeatherBadge.vue'

const props = defineProps({
  user: {
    type: Object,
    required: true
  }
})

const router = useRouter()

const goToDetails = () => {
  router.push(`/users/${props.user.id}`)
}
</script>

<template>
  <article class="card shadow" @click="goToDetails">
    <img
        class="card__avatar"
        :src="user.avatar"
        :alt="user.name"
    />

    <div class="card__info">
      <h3>{{ user.name }}</h3>
      <p>{{ user.email }}</p>
      <p>{{ user.city }}, {{ user.country }}</p>
      <p>{{ user.gender }}</p>
    </div>

    <WeatherBadge
        v-if="user.weather"
        :temperature="user.weather.temperature"
        :min="user.weather.min"
        :max="user.weather.max"
        :weatherCode="user.weather.weatherCode"
    />
  </article>
</template>

<style scoped>
.card {
  max-width: 320px;
  height: 360px;
  border-radius: 20px;
  background: #f5f5f5;
  position: relative;
  padding: 1.8rem;
  border: 1px solid #c3c6ce;
  transition: 0.5s ease-out;
  overflow: visible;
  color: black;

  display: flex;
  flex-direction: column;
  align-items: center;
}
.card:hover {
    box-shadow: 0px 0px 30px 1px rgba(0, 141, 255, 0.96);
}
.card__avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  box-shadow: 0px 0px 2px 1px rgba(0, 141, 255, 0.96);
}
</style>
