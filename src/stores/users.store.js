import { defineStore } from 'pinia'
import { fetchUsers } from '../api/user.api'
import { fetchCurrentWeather, fetchForecast } from '../api/weather.api'

export const useUsersStore = defineStore('users', {
    state: () => ({
        users: [],
        loading: false,
        error: null
    }),

    actions: {
        async loadUsers() {
            this.loading = true

            const users = await fetchUsers()

            this.users = users.map(user => ({
                ...user,
                weather: null,
                forecast: []
            }))

            this.loading = false
        },

        async loadUserWeather(userId) {
            const user = this.users.find(u => u.id === userId)
            if (!user || user.weather) return

            user.weather = await fetchCurrentWeather(
                user.latitude,
                user.longitude
            )
        },

        async loadUserForecast(userId) {
            const user = this.users.find(u => u.id === userId)
            if (!user || user.forecast.length) return

            user.forecast = await fetchForecast(
                user.latitude,
                user.longitude
            )
        }
    }
})
