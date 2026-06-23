import { useState, useEffect } from "react";
import Clock from "react-clock";
import "react-clock/dist/Clock.css";


function ClockCard({ city, country, timeZone }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const cityTime = new Date(
    time.toLocaleString("en-US", { timeZone })
  );

  return (
    <div className="clock-card">
      <h2>{city}</h2>

      <p className="country">
        {country}
      </p>

      <Clock
        value={cityTime}
        size={140}
      />

      {/* <p className="timezone">
        {timeZone}
      </p> */}

      <p className="time">
        {cityTime.toLocaleTimeString("en-CA")}
      </p>
    </div>
  );
}

export default ClockCard;