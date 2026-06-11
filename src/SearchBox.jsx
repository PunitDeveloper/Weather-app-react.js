import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";

export default function SearchBox({updateInfo}) {
    let [city, setCity] = useState("");
    let [error,setError] = useState(false);

    const API_url = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1`;
    const API_key = "9cd6dc6bddade70f11c98eea7806b486";

    let getWeatherInfo = async () => {
        try{
        let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_key}&units=metric`);
        let jsonResponse = await response.json();
        console.log(jsonResponse);
        let result = {
            city:city,
            temp:jsonResponse.main.temp,
            tempMin:jsonResponse.main.temp_min,
            tempMax:jsonResponse.main.temp_max,
            humidity:jsonResponse.main.humidity,
            feelislike:jsonResponse.main.feels_like,
            weather:jsonResponse.weather[0].description,
        }
        console.log(result);
        return result;
    }catch(err){
    throw err;
    }
    };


    


    let handleChange = (evt) => {
        setCity(evt.target.value);
    }

    let handleSubmit =async (evt) => {
        try{
        evt.preventDefault();
        console.log(city);
        setCity("");
        let newInfo = await getWeatherInfo(city);
        updateInfo(newInfo);
        }catch(err){
            setError(true);
        }
    }
    return (<div className="SearchBox">
        
        <form onSubmit={handleSubmit}>
            <TextField id="City" label="Enter City" variant="filled" required value={city} onChange={handleChange} style={{backgroundColor:"whitesmoke",opacity:"0.7"}}/>
            <br></br>
            <br></br>
            <Button variant="contained" type="submit" style={{opacity:"0.8"}}>Search</Button>
            {error && <p style={{color:"red"}}>No such place found in our api</p>}
        </form>

    </div>

    );
}