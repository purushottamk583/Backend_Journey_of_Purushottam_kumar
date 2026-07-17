import "./InfoBox.css";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SevereColdIcon from '@mui/icons-material/SevereCold';
 

export default function InfoBox({info}){

    const INIT_Image = "https://plus.unsplash.com/premium_photo-1729600377083-bbe558d8b7a6?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const COLD_Image = "https://cdn.pixabay.com/photo/2021/01/05/19/55/winter-5892335_640.jpg";
    const HOT_Image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF-5RLcd-lcYzEXTTfwdS468UvzE2f45CmOH17box7wz-ZK-r1oNig-Vc&s=10";
    const RAINY_Image = "https://img.magnific.com/free-photo/weather-effects-composition_23-2149853295.jpg";
     

    return(
        <div className="InfoBox">
            <div className="card">
                <Card sx={{ maxWidth: 345 }}>
                    <CardActionArea>
                        <CardMedia
                        component="img"
                        height="140"
                        image={
                            info.humidity > 80
                            ? RAINY_Image
                            : info.temp > 15
                            ? HOT_Image
                            : COLD_Image
                        }
                        alt="green iguana"
                        />
                        <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {info.city} {
                            info.humidity > 80
                            ? <ThunderstormIcon/>
                            : info.temp > 15
                            ? <SunnyIcon/>
                            : <SevereColdIcon/>
                        }
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                            <p>Tempreture = {info.temp}&deg;C</p>
                            <p>Humidity = {info.humidity}</p>
                            <p>Min_Temp = {info.temp_min}</p>
                            <p>Max_Temp = {info.temp_max}</p>
                            <p>The weather can be described as <b>{info.weather}</b> and feels like = {info.feels_like}&dug;C</p>
                        </Typography>
                        </CardContent>
                    </CardActionArea>
                </Card>
            </div>
        </div>
    )
}