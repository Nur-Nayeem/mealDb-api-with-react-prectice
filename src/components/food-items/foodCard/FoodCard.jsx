import React from 'react'
import FoodDerailsModal from './modal/FoodDerailsModal';
const FoodCard = ({ food }) => {
    const { idMeal, strMealThumb, strMeal, strInstructions } = food;
    const modalId = `modal_${idMeal}`;
    return (
        <div className='flex flex-col sm:flex-row gap-6 border-2 border-[#100F0F10] rounded-lg'>
            <figure className='rounded-lg w-full p-2 sm:w-60 '>
                <img className='rounded-lg w-full h-full' src={strMealThumb} alt="" />
            </figure>
            <div className='max-w-2xs flex flex-col justify-center gap-4 py-12 px-7 sm:pr-7'>
                <h3 className='text-[#403F3F] font-bold text-2xl'>{strMeal}</h3>
                <p className='text-[var(--dark-3)] text-lg'>{strInstructions.slice(0, 80)}</p>
                <button onClick={() => document.getElementById(modalId).showModal()} className='underline cursor-pointer text-lg font-semibold text-[#FFC107] w-max mt-2'>View Details</button>
            </div>
            <FoodDerailsModal id={modalId} strMealThumb={strMealThumb} strMeal={strMeal} strInstructions={strInstructions} />
        </div>
    )
}

export default FoodCard