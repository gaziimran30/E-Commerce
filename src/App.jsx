import React from 'react'
import Header from './Components/Header/Header';
import BestDeal from './Components/BestDeal/BestDeal';
import Shop from './Components/Shop/Shop';
import Brands from './Components/Brands/Brands';
import Essentials from './Components/Essentials/Essentials';
import Footer from './Components/Footer/Footer';

const App = () => {
  return (
    <>
      <Header />
      <BestDeal />
      <Shop />
      <Brands />
      <Essentials />
      <Footer />
    </>
  )
}

export default App;