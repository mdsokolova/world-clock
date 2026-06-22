import { useState, useEffect } from "react"

function ClockCard({ city, country, timeZone }) {

  const [time, setTime] = useState(
    new Date().toLocaleTimeString(
      "en-CA",
      { timeZone }
    )
  )

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString(
          "en-CA",
          { timeZone }
        )
      )
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div>
      <h2>{city}</h2>
      <p>{country}</p>
      <p>{timeZone}</p>
      <p>{time}</p>
    </div>
  )
}

export default ClockCard