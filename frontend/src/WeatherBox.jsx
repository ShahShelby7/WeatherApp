import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
// import ThunderstormIcon from '@mui/icons-material/ThunderstormIcon';
// import AcUnitIcon from '@mui/icons-material/AcUnitIcon';
// import WbSunnyIcon from '@mui/icons-material/WbSunnyIcon';




export default function WeatherBox({info}){
  return(
    <Card sx={{ minWidth: 350 }} style={{backgroundColor:'#3b3b3baa',color:"white"}}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image="https://plus.unsplash.com/premium_photo-1664303017917-71ebeb42343d?q=80&w=1373&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="weather"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {info.city}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
            <h2>{info.temp} &deg;C</h2>
            <p>feels Like {info.feelsLike} &deg;C</p>
            <p>Max Temp : {info.temp_max}</p>
            <p>Min Temp : {info.temp_min}</p>
            <div><b>Overall Weather is {info.weather}</b></div>
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  )
}