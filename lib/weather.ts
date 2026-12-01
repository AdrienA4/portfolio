import type { IconType } from "react-icons"
import {
  PiCloudFill,
  PiCloudFogFill,
  PiCloudLightningFill,
  PiCloudMoonFill,
  PiCloudRainFill,
  PiCloudSnowFill,
  PiCloudSunFill,
  PiMoonFill,
  PiSunFill,
} from "react-icons/pi"

export const LOCATION = {
  name: "Ras Al Khaimah",
  latitude: 25.7895,
  longitude: 55.9432,
}

export type Weather = {
  temperature: number
  feelsLike: number
  humidity: number
  windSpeed: number
  code: number
  isDay: boolean
}

type Condition = {
  label: string
  Icon: IconType
}

export async function fetchWeather(signal?: AbortSignal): Promise<Weather> {
  const params = new URLSearchParams({
    latitude: String(LOCATION.latitude),
    longitude: String(LOCATION.longitude),
    current:
      "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day",
    timezone: "auto",
  })

  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?${params}`,
    { signal }
  )
  if (!response.ok) throw new Error("Weather request failed")

  const { current } = await response.json()

  return {
    temperature: current.temperature_2m,
    feelsLike: current.apparent_temperature,
    humidity: current.relative_humidity_2m,
    windSpeed: current.wind_speed_10m,
    code: current.weather_code,
    isDay: current.is_day === 1,
  }
}

export function getCondition(code: number, isDay: boolean): Condition {
  if (code === 0) {
    return { label: "Clear sky", Icon: isDay ? PiSunFill : PiMoonFill }
  }
  if (code === 1) {
    return {
      label: "Mainly clear",
      Icon: isDay ? PiCloudSunFill : PiCloudMoonFill,
    }
  }
  if (code === 2) {
    return {
      label: "Partly cloudy",
      Icon: isDay ? PiCloudSunFill : PiCloudMoonFill,
    }
  }
  if (code === 3) return { label: "Overcast", Icon: PiCloudFill }
  if (code === 45 || code === 48) return { label: "Fog", Icon: PiCloudFogFill }
  if (code >= 51 && code <= 57) {
    return { label: "Drizzle", Icon: PiCloudRainFill }
  }
  if (code >= 61 && code <= 67) {
    return { label: "Rain", Icon: PiCloudRainFill }
  }
  if (code >= 71 && code <= 77) {
    return { label: "Snow", Icon: PiCloudSnowFill }
  }
  if (code >= 80 && code <= 82) {
    return { label: "Rain showers", Icon: PiCloudRainFill }
  }
  if (code === 85 || code === 86) {
    return { label: "Snow showers", Icon: PiCloudSnowFill }
  }
  if (code >= 95) {
    return { label: "Thunderstorm", Icon: PiCloudLightningFill }
  }

  return { label: "Unknown", Icon: PiCloudFill }
}
