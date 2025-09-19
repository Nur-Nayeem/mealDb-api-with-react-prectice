import React, { use, useState } from 'react'
import FoodCard from './foodCard/FoodCard'
const FoodSection = ({ fetchFood }) => {
    const foodsData = use(fetchFood)
    const { meals } = foodsData;
    console.log(meals);
    const [showAll, setShowAll] = useState(false)

    const displayMeals = showAll ? meals : meals.slice(0, 6);
    const textInBtn = showAll ? "See less" : "See All";

    const handleSeeAll = () => {
        setShowAll(prev => !prev)
    }

    return (
        <div className='container mx-auto my-24 flex flex-col justify-center'>
            <h2 className='text-[var(--dark-1)] text-4xl font-semibold text-center my-12'>Your Favourite Food</h2>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 place-items-center'>
                {
                    displayMeals.map(food => <FoodCard key={food.idMeal} food={food} />)
                }
            </div>
            <button onClick={handleSeeAll} className='bg-[var(--button-bg)] text-[var(--button-text)] text-xl font-bold py-4 px-10 rounded-xl my-6 w-max mx-auto cursor-pointer'>{textInBtn}</button>

        </div>
    )
}

export default FoodSection