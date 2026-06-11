import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";



export default function WeatherApp({style}) {
    let [weatherInfo, setWeatherInfo] = useState({
        city: "Vadodara",
        feelslike: 36.34,
        humidity: 63,
        temp: 31.27,
        tempMax: 31.27,
        tempMin: 31.27,
        weather: "clear sky"
    });


    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }

    return (
        
            <div style={{ textAlign: "center" },style} >
                <h1 style={{ opacity: "0.8", color: "white" }}><i><b>Weather App By Punit:)</b></i></h1>
                <SearchBox updateInfo={updateInfo} />
                <br></br>
                <InfoBox info={weatherInfo} />
            </div>
        



    );
}