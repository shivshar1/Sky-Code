import { useState } from 'react';
import { Box,Card,CardContent,Typography,TextField,Button} from '@mui/material';
import overcastclouds from '../img/overcastclouds.jpg';
import sunnyImg from '../img/sunny.jpg';
import hazeImg from '../img/haze.jpg';
import smokeImg from '../img/smokeImg.jpg';
import mistImg from '../img/mist.jpg';
import fogImg from '../img/fog.jpg';
import dustImg from '../img/dust.jpg';
import sandImg from '../img/dust.jpg';

const getBackgroundImage = (weather) => {
  if (!weather) return 'none';

  const main = weather.weather[0].main.toLowerCase();
  const desc = weather.weather[0].description.toLowerCase();

  switch (main) {
    case 'clear':
      return `url(${sunnyImg})`;

    case 'haze':
      return `url(${hazeImg})`;

    case 'smoke':
      return `url(${smokeImg})`;

    case 'mist':
      return `url(${mistImg})`;

    case 'fog':
      return `url(${fogImg})`;

    case 'dust':
      return `url(${dustImg})`;

    case 'sand':
      return `url(${sandImg})`;

    case 'ash':
      return `url(${ashImg})`;
      
    case 'clouds':
      return `url(${overcastclouds})`;


    default:
      // fallback based on description
      if (desc.includes('cloud')) return 'linear-gradient(#90a4ae, #cfd8dc)';
      if (desc.includes('rain')) return 'linear-gradient(#37474f, #607d8b)';
      return 'linear-gradient(#eceff1, #ffffff)';
  }
};
function WeatherDashboard() {
  const API_KEY = '7a747bf83ad8f3a20ecd55111a6dc295';

  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [weatherDesc, setWeatherDescription] = useState(null);
  const [error, setError] = useState('');
  
  const handleSubmit = async () => {
    if (!city) {
      setError('Please enter a city name');
      return;
    }

    try {
      setError('');
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();

      if (data.cod !== 200) {
        setError(data.message);
        setWeather(null);
        return;
      }

      setWeather(data);
      console.log("data.weather[0].description",data.weather[0].description);
      setWeatherDescription(data.weather[0].description);
      //
      console.log("setWeatherStatus",weather.weather[0].description)
      setWeatherStatus(weather.weather[0].description);
    } catch {
      // setError('Something went wrong');
    }
  };

  return (
    /* Full page background */
    <Box
      sx={{
    minHeight: '100vh',
    backgroundImage: getBackgroundImage(weather),
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    transition: 'background-image 0.5s ease-in-out',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
      }}
    >
      {/* Overlay */}
      <Box
        sx={{
          backgroundColor: 'rgba(0,0,0,0.55)',
          p: 4,
          borderRadius: 2,
          width: '100%',
          maxWidth: 500,
          color: '#121212',
        }}
      >
        {/* Search */}
        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField
            fullWidth
            label="Enter City Name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            sx={{
              input: { color: '#fff' },
              label: { color: '#fff' },
              '& .MuiOutlinedInput-root fieldset': {
                borderColor: '#fff',
              },
            }}
          />
          {
            city && (
              <Button variant="contained" onClick={handleSubmit}>
                Search
              </Button>
            )
          }
        </Box>

        {/* Error */}
        {error && (
          <Typography color="error" sx={{ mt: 2 }}>
            {error}
          </Typography>
        )}

        {/* Weather Info */}
        {weather && (
          <Card sx={{ mt: 4, backgroundColor: 'rgba(14, 13, 13, 0.9)' }}>
            <CardContent>
              <Typography variant="h5">
                {weather.name}, {weather.sys.country}
              </Typography>

              <Typography sx={{ mt: 1 }}>
                Temperature: {weather.main.temp}°C
              </Typography>

              <Typography>
                Weather: {weather.weather[0].description}
              </Typography>

              <Typography>
                Humidity: {weather.main.humidity}%
              </Typography>
            </CardContent>
          </Card>
        )}
      </Box>
    </Box>
  );
}

export default WeatherDashboard;
