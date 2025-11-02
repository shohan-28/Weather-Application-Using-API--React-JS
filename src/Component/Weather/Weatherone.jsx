import React, { useEffect, useState } from 'react';

const Weatherone = () => {

    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState(null)

    const API_KEY = "14339234768b3fe8069ba37993637eb8";

    const fetchWeather = () => {
        if (!city) return;

        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
            .then((response) => {
                if (!response.ok) throw new Error("City not found");
                return response.json();
            })
            .then((data) => {
                console.log(data);
                setWeather(data);
                setError(null);
            })
            .catch((error) => {
                setWeather(null);
                setError(error.message);
            });
    };

    return (
        <div>
            <div className='flex justify-center items-center h-[60px] w-full bg-amber-400 '>
                <p className='text-2xl text-black '>Weather in this Location </p>
            </div>
            <div className='flex justify-center items-center space-x-2 pt-5'>
                <input
                    type="text"
                    value={city}
                    placeholder='Enter City'
                    onChange={(e) => setCity(e.target.value)}
                    className='h-[40px] w-[150px] rounded-md border border-amber-400 pl-2'></input>
                <button
                    onClick={() => fetchWeather()}
                    className=' h-[40px] w-[100px] bg-amber-500 rounded-md hover:bg-amber-400 cursor-pointer'>Click here</button>


            </div>

            {error && (
                <p className='text-red'>{error}</p>
            )}

            {weather && (
                <div className='text-center mt-4 space-y-2'>
                    <div className='flex justify-center'>
                         <h3>Current City: <span className='text-green-500 font-bold'>{weather.name}</span></h3>
                         <p>,{weather.sys.country}</p>
                    </div>
                    <p>🌡 Temperature: {weather.main.temp}°C</p>
                    <p>☁ Condition: {weather.weather[0].description}</p>
                </div>
            )}
        </div>
    );
};

export default Weatherone;