import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'

const Search = () => {
    return (
        <div className="flex flex-col sm:flex-row items-stretch w-full max-w-2xl mx-auto p-4 sm:gap-0 gap-2">
            <label className="flex items-center bg-white px-4 py-4 rounded-xl sm:rounded-l-xl sm:rounded-r-none flex-1 text-black">
                <FontAwesomeIcon icon={faMagnifyingGlass} />
                <input
                    type="text"
                    placeholder="Search any food"
                    className="ml-2 w-full bg-white focus:outline-none"
                />
            </label>
            <button className="bg-[var(--button-bg)] text-[var(--button-text)] text-xl font-bold py-4 px-6 rounded-xl sm:rounded-l-none sm:rounded-r-xl">
                Search
            </button>
        </div>
    )
}

export default Search
