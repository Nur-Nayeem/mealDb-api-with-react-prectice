import React from 'react'
import Navbar from './components/navbar/Navbar'
import HeroSection from './components/hero/HeroSection'
import FoodSection from './components/food-items/FoodSection'

const fetchFood = fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=c").then(res => res.json())



const App = () => {
  return (
    <div className='w-[100vw]'>
      <Navbar />
      <HeroSection />
      <FoodSection fetchFood={fetchFood} />
    </div>
  )
}

export default App