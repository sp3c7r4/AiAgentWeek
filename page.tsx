"use client"

import { RealtimeAgent, RealtimeSession } from "@openai/agents/realtime"
import { useRef, useState } from "react"
import { getSessionToken } from "./server/token";

const agent = new RealtimeAgent({
  name: "Voice Agent",
  instructions: "You're a voice agent that can answer questions and help with tasks."
})

export default function Home() {
  const session = useRef< RealtimeSession | null >(null);
  const [ connected, setConnected ] = useState(false);
  const [history, setHistory] = useState<RealtimeItem[]>([]);

  async function onConnect() {
    if (connected) {
      setConnected(false);
      session.current?.close()
    } else {
      const token = await getSessionToken();
      console.log(token)
      const session = new RealtimeSession(agent, {
        model: "gpt-4o-realtime-preview-2025-06-03"
      })
      await session.connect({
        apiKey: token
      })
      setConnected(true);
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Voice Agent Demo</h1>
      <button
        onClick={onConnect}
        className="bg-black text-white p-2 rounded-md hover:bg-gray-800 cursor-pointer"
      >
        {connected ? "Disconnect" : "Connect"}
      </button>
      <ul>
        {history
          .filter((item) => item.type === "message")
          .map((item) => (
            <li key={item.itemId}>
              {item.role}: {JSON.stringify(item.content)}
            </li>
          ))}
      </ul>
    </div>
  )
}