import { useState } from "react";
import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"

export default function WeatherApp(){

    const [weatherInfo, setweatherInfo] = useState({
        city: "Delhi",
        feels_like: 24.84,
        temp: 25.05,
        tmep_min: 25.05,
        temp_max: 25.05,
        humidity: 47,
        weather: "haze,"
    });

    let updateInfo = (newInfo) => {
        setweatherInfo(newInfo);
    }

    return(
        <div style={{textAlign: "center"}}>
            <h3>Weather App by purushottam</h3>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo}/>
        </div>
    )
}