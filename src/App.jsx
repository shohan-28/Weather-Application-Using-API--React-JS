import React from 'react';

import WeatherOne from './Component/Weather/WeatherOne';

const App = () => {
  return (
    <div className='h-screen bg-gradient-to-tr from-orange-100 via-pink-100 to-rose-100'>
      <WeatherOne></WeatherOne>
    </div>
  );
};

export default App;