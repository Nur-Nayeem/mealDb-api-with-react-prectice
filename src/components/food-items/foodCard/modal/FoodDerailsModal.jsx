import React from 'react';

const FoodDerailsModal = ({ id, strMealThumb, strMeal, strInstructions }) => {
    return (
        <div>
            <dialog id={id} className="modal modal-bottom sm:modal-middle">
                {/* Add !max-w-none to override all max-width rules */}
                <div className="modal-box w-full !max-w-none">
                    <h3 className="font-bold text-lg">{strMeal}</h3>
                    <figure>
                        <img src={strMealThumb} alt="" />
                    </figure>
                    <p><b>Instruction: </b>{strInstructions}</p>
                    <div className="modal-action">
                        <form method="dialog">
                            <button className="btn bg-[#DC3545] text-white">Close</button>
                        </form>
                    </div>
                </div>
            </dialog>
        </div>
    );
};

export default FoodDerailsModal;