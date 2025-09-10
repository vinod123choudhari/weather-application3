
import { data } from 'react-router-dom';
import './App.css'
import { useEffect, useState } from 'react';

export default function App() {
  const [city,setcity] = useState("Haridwar")
  const [weatherData,setWeatherData] = useState(null)
  const currentDate = new Date()
 const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];


 const month = months[currentDate.getMonth()]
const day =currentDate.getDate();
const year = currentDate.getFullYear();
const formateDate = `${month} ${day}, ${year}`


const API_KEY = "60fd379444b6b893d432bce11d3bbcff";

const fetchWeatherData = async ()=>{

  try {

    const response = await fetch(
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

    )
    console.log(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)

    const data = await response.json()
     console.log(data)
     setWeatherData(data)
     
    
  } catch (error) {
    console.log(error)
    
  }
}

useEffect(()=>{
  fetchWeatherData();

},[])

const handleInputChange = (event)=>{
    console.log(event.target.value)
    setcity(event.target.value)
}

const handlesubmit =(event)=>{
  event.preventDefault()
  fetchWeatherData()
}




  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-75 h-90 rounded-2xl bg-yellow-500 p-6 text-center shadow-xl ring-2 ring-red-500">
       {weatherData && (
        <>
         {/* Date */}
        <p className="text-white/80 mb-3">{formateDate}</p>

        {/* City */}
        <h2 className="text-2xl font-bold text-white">{weatherData.name}</h2>

        {/* Weather icon */}
        <div className="flex justify-center my-4">
          <img
    src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
    alt={weatherData.weather[0].description}
    className="w-20 h-20"
  />
        </div>

        {/* Temperature */}
        <p className="text-4xl font-bold text-white">{weatherData.main.temp}</p>
        <p className="text-white/90">{weatherData.weather[0].main}</p>

         {/* Input + Button */}
        <form onSubmit={handlesubmit} className="mt-5 flex">
          <input
            value={city}
            placeholder="Enter city name"
            className="flex-1 rounded-l-lg p-2 outline-none bg-amber-50"
            onChange={handleInputChange}
          />
        <button
  type="submit"
  className="
    rounded-r-lg 
    bg-red-500
    px-4 
    text-white 
    hover:bg-yellow-375       /* colour on hover */
    sm:hover:bg-green-500     /* hover colour on ≥640px (sm) */
    md:hover:bg-red-500       /* hover colour on ≥768px (md) */
  "
>
  Get
</button>

        </form>
        </>
       )}
      </div>
    </div>
  );
}
