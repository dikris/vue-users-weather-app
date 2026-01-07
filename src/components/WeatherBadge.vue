<script setup>
import { computed } from 'vue'

const props = defineProps({
  temperature: {
    type: Number,
    required: true
  },
  min: {
    type: Number,
    required: true
  },
  max: {
    type: Number,
    required: true
  },
  weatherCode: {
    type: Number,
    required: true
  }
})

const weatherIcon = computed(() => {
  const code = props.weatherCode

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
  <div class="weather">
    <span class="weather__icon">{{ weatherIcon }}</span>

    <div class="weather__temp">
      {{ Math.round(temperature) }}°
    </div>

    <div class="weather__range">
      {{ Math.round(min) }}° / {{ Math.round(max) }}°
    </div>
  </div>
</template>

<style scoped>
.weather {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 64px;
}

.weather__icon {
  font-size: 22px;
}

.weather__temp {
  font-size: 18px;
  font-weight: 600;
}

.weather__range {
  font-size: 12px;
  opacity: 0.7;
}
</style>
