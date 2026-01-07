<script setup>
import { onMounted, computed } from 'vue'
import { useUsersStore } from '../stores/users.store'
import UserCard from '../components/UserCard.vue'

const usersStore = useUsersStore()

onMounted(async () => {
  await usersStore.loadUsers()

  usersStore.users.forEach(user => {
    usersStore.loadUserWeather(user.id)
  })
})


const users = computed(() => usersStore.users)
const loading = computed(() => usersStore.loading)
const error = computed(() => usersStore.error)
</script>

<template>
  <div v-if="loading">Loading...</div>
  <div v-else-if="error">{{ error }}</div>

  <div v-else class="users__grid">
    <UserCard
        v-for="user in users"
        :key="user.id"
        :user="user"
    />
  </div>
</template>

<style scoped>
.users__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 120px;
}
</style>
