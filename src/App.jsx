import ClockCard from "./ClockCard"
import "./App.css"

function App() {
  return (
    <main className="app">
      <section className="hero">
        <p className="eyebrow">Global time dashboard</p>
        <h1>World Clock</h1>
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