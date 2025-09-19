import React from 'react'
import Search from './search/Search'
import '../../App.css'
const HeroSection = () => {
    return (
        <div className="bg-[url('/hero.png')] bg-no-repeat bg-cover bg-center h-[650px] w-screen  flex flex-col items-center justify-center px-2.5">
            <div className='text-white max-w-2xl flex flex-col gap-7'>
                <h1 className='text-6xl font-bold text-center'>Taste Our Delicious Best Foods</h1>
                <p className='text-center'>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humou.</p>
                <Search />
            </div>
        </div>

    )
}

export default HeroSection