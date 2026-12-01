import { useEffect, useState } from "react"
import { LANYARD_SOCKET_URL, type LanyardData } from "@/lib/lanyard"

const MAX_RECONNECT_DELAY = 30_000

export function useLanyard(id: string) {
  const [data, setData] = useState<LanyardData | null>(null)

  useEffect(() => {
    let socket: WebSocket | null = null
    let heartbeat: ReturnType<typeof setInterval> | undefined
    let reconnectTimer: ReturnType<typeof setTimeout> | undefined
    let reconnectAttempts = 0
    let cancelled = false

    function connect() {
      if (cancelled) return

      const ws = new WebSocket(LANYARD_SOCKET_URL)
      socket = ws

      ws.onmessage = ({ data: raw }) => {
        let message

        try {
          message = JSON.parse(raw)
        } catch {
          return
        }

        if (message.op === 1) {
          reconnectAttempts = 0
          ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: id } }))

          clearInterval(heartbeat)
          heartbeat = setInterval(() => {
            if (ws.readyState === WebSocket.OPEN) {
              ws.send(JSON.stringify({ op: 3 }))
            }
          }, message.d.heartbeat_interval)
        }

        if (message.op === 0 && message.d?.discord_user) {
          setData(message.d)
        }
      }

      ws.onclose = () => {
        clearInterval(heartbeat)
        heartbeat = undefined

        if (cancelled) return

        const delay = Math.min(
          1000 * 2 ** reconnectAttempts,
          MAX_RECONNECT_DELAY
        )
        reconnectAttempts++

        reconnectTimer = setTimeout(connect, delay)
      }

      ws.onerror = () => {
        ws.close()
      }
    }

    connect()

    return () => {
      cancelled = true
      clearInterval(heartbeat)
      clearTimeout(reconnectTimer)
      socket?.close()
    }
  }, [id])

  return data
}
