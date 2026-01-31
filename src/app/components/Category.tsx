import React from 'react';

const Category = () => {
    return (
        <div className='px-14 bg-[#fefaf8] py-17.5'>
            <h4 className='text-xl'>Category</h4>
            <h3 className='text-5xl font-semibold mt-3'>Popular <span className='text-[#ed6a24]'>category</span></h3>
            {/* box card */}
         <div className=' grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-10 justify-items-center mt-16.25'>


            <div className='w-34.75 h-32 bg-[#e1b47b] rounded-2xl '>
                <div className='h-23.5 '>
                    <img className='w-full h-full object-cover object-center relative -top-4' src="https://i.ibb.co.com/MxQgZ1rz/p-9-png.png" alt="logo" />
                </div>
                <p className='text-center text-xl font-medium text-white relative -top-2'>Donuts</p>
            </div>
            <div className='w-34.75 h-32 bg-[#fa8d1c] rounded-2xl '>
                <div className='h-23.5 '>
                    <img className='w-full h-full object-cover object-center relative -top-4' src="https://i.ibb.co.com/ZzVn6q4f/p-9-png.png" alt="logo" />
                </div>
                <p className='text-center text-xl font-medium text-white relative -top-2'>Pizza</p>
            </div>
            <div className='w-34.75 h-32 bg-[#fd683e] rounded-2xl '>
                <div className='h-23.5 '>
                    <img className='w-full h-full object-cover object-center relative -top-4' src="https://i.ibb.co.com/20g3Sycx/p-9-png-1.png" alt="logo" />
                </div>
                <p className='text-center text-xl font-medium text-white relative -top-2'>Kebab</p>
            </div>
            <div className='w-34.75 h-32 bg-[#f88f0a] rounded-2xl '>
                <div className='h-23.5 '>
                    <img className='w-full h-full object-cover object-center relative -top-4' src="https://i.ibb.co.com/jPbkW2jX/p-9-png-2.png" alt="logo" />
                </div>
                <p className='text-center text-xl font-medium text-white relative -top-2'>Burger</p>
            </div>
            <div className='w-34.75 h-32 bg-[#f75e28] rounded-2xl '>
                <div className='h-23.5 '>
                    <img className='w-full h-full object-cover object-center relative -top-4' src="https://i.ibb.co.com/JjRySrxp/p-9-png-3.png" alt="logo" />
                </div>
                <p className='text-center text-xl font-medium text-white relative -top-2'>Sandwich</p>
            </div>
            <div className='w-34.75 h-32 bg-[#fcbd00] rounded-2xl '>
                <div className='h-23.5 '>
                    <img className='w-full h-full object-cover object-center relative -top-4' src="https://i.ibb.co.com/gLPNvJ4J/p-9-png-4.png" alt="logo" />
                </div>
                <p className='text-center text-xl font-medium text-white relative -top-2'>Shawarma</p>
            </div>
            <div className='w-34.75 h-32 bg-[#da270f] rounded-2xl '>
                <div className='h-23.5 '>
                    <img className='w-full h-full object-cover object-center relative -top-4' src="https://i.ibb.co.com/SZQ8vqN/p-9-png-5.png" alt="logo" />
                </div>
                <p className='text-center text-xl font-medium text-white relative -top-2'>tacco</p>
            </div>
        
        </div>
            
        </div>
    );
};

export default Category;

// 