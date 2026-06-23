import ClockCard from "./ClockCard"
import "./App.css"
import { Globe } from "lucide-react";

function App() {
  return (
    <main className="app">
      <section className="hero">
        <p className="eyebrow">Global time dashboard</p>
        
        <h1>
  World <span className="accent">Clock</span>
 
</h1>
        <p className="tagline">
  Live local times around the world
</p>
      </section>

      <section className="clock-grid">
        <ClockCard
          city="Vancouver"
          country="Canada"
          timeZone="America/Vancouver"
        />

        <ClockCard
          city="Madrid"
          country="Spain"
          timeZone="Europe/Madrid"
        />

        <ClockCard
          city="Moscow"
          country="Russia"
          timeZone="Europe/Moscow"
        />
      </section>
    </main>
  )
}

export default App