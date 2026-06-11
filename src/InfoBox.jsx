
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
import CloudIcon from '@mui/icons-material/Cloud';

import "./InfoBox.css"
export default function InfoBox({info}) {
    const INIT_URL = "https://images.unsplash.com/36/STzPBJUsSza3mzUxiplj_DSC09775.JPG?q=80&w=1161&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    
    
    const COLD_URL = "https://plus.unsplash.com/premium_photo-1670493556860-13e006e6faa4?q=80&w=697&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const HOT_URL = "https://images.unsplash.com/photo-1524594081293-190a2fe0baae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8SG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
    const RAINY_URL = "https://images.unsplash.com/photo-1509635022432-0220ac12960b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const MOD_URL = "https://images.unsplash.com/photo-1703355333725-e6e034ac30cd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fE1vZGVyYXRlJTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
    
    return (
        <div className="InfoBox">
            
            <div className="cardContainer">
                <Card sx={{ maxWidth: 345 }}>
                    <CardMedia
                        sx={{ height: 140 }}
                        image={
                        info.humidity > 80  ? RAINY_URL: info.temp < 10? COLD_URL : info.temp>15 ? HOT_URL : MOD_URL
                        }
                        title="green iguana"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {info.city}&nbsp;
                            {info.humidity > 80 && info.temp>10 ? <ThunderstormIcon/>: info.temp < 10? <AcUnitIcon/> : info.temp>15 ?<SunnyIcon/> : <CloudIcon/>}
                            
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }} component="div">
                            <p>Temperature : {info.temp}&deg;</p>
                            <p>Humidity : {info.humidity}%</p>
                            <p>Mininmum Temp :{info.tempMin}</p>
                            <p>Maximum Temp :{info.tempMax}</p>
                            <p>Weather can be described as <i><b>{info.weather}</b></i> and <i><b>feels like {info.feelislike}</b></i></p>
                        </Typography>
                    </CardContent>
                </Card>
            </div>

        </div>
    );
}