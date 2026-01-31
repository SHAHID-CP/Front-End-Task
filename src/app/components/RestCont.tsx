import React from 'react';
import RestCard from './RestCard';

const RestCont = () => {
    return (
        <div className='px-14 bg-[#fefaf8] py-17.5'>
            <h4 className='text-xl'>Popular Food</h4>
            <div className='mt-3 lg:flex items-center justify-between'>
                <h3 className='text-5xl font-semibold mb-4'>Popular <span className='text-[#ed6a24]'>Restaurent Near me</span></h3>
                <div className='py-3 px-10 max-w-fit rounded-lg text-[#ed6a24] text-xl font-semibold text-center border border-1 cursor-pointer'>
                    View All
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 mt-16.25">
                <RestCard></RestCard>
            </div>
        </div>
    );
};

export default RestCont;