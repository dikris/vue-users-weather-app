<script setup>
import { computed } from 'vue'

const props = defineProps({
  day: {
    type: Object,
    required: true
  }
})

const weatherIcon = computed(() => {
  const code = props.day.weatherCode

  if (code === 0) return '☀️' // Clear sky
  if ([1, 2, 3].includes(code)) return '🌤' // Mainly clear, partly cloudy, overcast
  if ([45, 48].includes(code)) return '🌫' // Fog
  if ([51, 53, 55].includes(code)) return '🌦' // Drizzle
  if ([56, 57].includes(code)) return '❄️🌧' // Freezing drizzle
  if ([61, 63, 65].includes(code)) return '🌧' // Rain
  if ([66, 67].includes(code)) return '❄️🌧' // Freezing rain
  if ([71, 73, 75].includes(code)) return '❄️' // Snow
  if (code === 77) return '🌨' // Snow grains
  if ([80, 81, 82].includes(code)) return '🌧' // Rain showers
  if ([85, 86].includes(code)) return '❄️🌨' // Snow showers
  if ([95, 96, 99].includes(code)) return '⛈' // Thunderstorm

  return '🌡' // Unknown
})
</script>

<template>
  <div class="forecast-item">
    <p class="date">{{ day.date }}</p>
    <span class="icon">{{ weatherIcon }}</span>
    <p class="temp">{{ Math.round(day.max) }}° / {{ Math.round(day.min) }}°</p>
  </div>
</template>

<style scoped>
.forecast-item {
  min-width: 90px;
  padding: 8px;
  border-radius: 8px;
  background: #f5f5f5;
  text-align: center;
}

.icon {
  font-size: 20px;
}

.temp {
  font-size: 13px;
  opacity: 0.8;
}

.date {
  font-size: 12px;
  opacity: 0.6;
}
</style>
