<script setup>
import { onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUsersStore } from '../stores/users.store'
import ForecastItem from '../components/ForecastItem.vue'

const route = useRoute()
const router = useRouter()
const usersStore = useUsersStore()

const userId = route.params.id

const user = computed(() =>
    usersStore.users.find(u => u.id === userId)
)

onMounted(async () => {
  if (!usersStore.users.length) {
    await usersStore.loadUsers()
  }

  await usersStore.loadUserForecast(userId)
})

const goBack = () => {
  router.push('/')
}
</script>


<template>
  <div v-if="user">
    <button class="btn" @click="goBack">← Back to Users</button>

    <div class="user-detail">
      <img :src="user.avatar" :alt="user.name" class="user-detail__avatar" />

      <div class="user-detail__info">
        <h2>{{ user.name }}</h2>
        <p>Email: {{ user.email }}</p>
        <p>Gender: {{ user.gender }}</p>
        <p>Location: {{ user.city }}, {{ user.country }}</p>
      </div>

      <div class="user-detail__forecast" v-if="user.forecast.length">
        <h3>7-Day Weather Forecast</h3>

        <div class="forecast-list">
          <ForecastItem
              v-for="day in user.forecast"
              :key="day.date"
              :day="day"
          />
        </div>
      </div>
    </div>
  </div>

  <p v-else>Loading user details...</p>
</template>

<style scoped>
.user-detail {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.user-detail__avatar {
  width: 200px;
  height: 200px;
  border-radius: 50%;
}

.user-detail__forecast {
  margin-top: 24px;
}

.forecast-list {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  align-items: center;
  flex: 0 0 auto;
  scroll-snap-align: start;
}

.btn {
  padding: 12.5px 30px;
  border: 0;
  border-radius: 100px;
  background-color: #2ba8fb;
  color: #ffffff;
  font-weight: Bold;
  transition: all 0.5s;
  -webkit-transition: all 0.5s;
  text-align: start !important;
  margin-bottom: 20px;
}

.btn:hover {
  background-color: #6fc5ff;
  box-shadow: 0 0 20px #6fc5ff50;
  transform: scale(0.98);
}

.btn:active {
  background-color: #3d94cf;
  transition: all 0.25s;
  -webkit-transition: all 0.25s;
  box-shadow: none;
}
@media (max-width: 768px) {
  .forecast-list {
    gap: 8px;
  }
}

</style>
