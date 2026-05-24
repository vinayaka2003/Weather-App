import React from 'react';
import Weather from './components/Weather';
import Heading from './components/Heading';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className='app'>
      <Heading />
      <Weather />
      <Footer />
    </div>
  );
};

export default App;
