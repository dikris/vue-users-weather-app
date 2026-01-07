export async function fetchCurrentWeather(lat, lon) {
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch weather');
        const data = await res.json();
        return {
            temperature: data.current_weather.temperature,
            weatherCode: data.current_weather.weathercode,
            min: data.daily.temperature_2m_min[0],
            max: data.daily.temperature_2m_max[0]
        };
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function fetchForecast(lat, lon) {
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch forecast');
        const data = await res.json();
        return data.daily.time.map((date, index) => ({
            date,
            min: data.daily.temperature_2m_min[index],
            max: data.daily.temperature_2m_max[index],
            weatherCode: data.daily.weathercode[index]
        }));
    } catch (error) {
        console.error(error);
        throw error;
    }
}