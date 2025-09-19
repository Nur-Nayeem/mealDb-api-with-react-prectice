import React from 'react'
import '../../App.css'
const Navbar = () => {
    return (
        <div className='container mx-auto flex justify-between items-center my-7 px-2.5 flex-col gap-2.5 sm:flex-row'>
            <h1 className='text-[var(--dark-2)] text-2xl font-bold'>Tasty HUT</h1>
            <button className='bg-[var(--button-bg)] text-[var(--button-text)] text-xl font-bold py-4 px-10 rounded-xl'>Sign Up</button>
        </div>
    )
}

export default Navbar