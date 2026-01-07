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
  <article class="card" @click="goToDetails">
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
  cursor: pointer;
  transition: transform 0.2s ease;
}
.card:hover {
  transform: translateY(-4px);
}
</style>
`
