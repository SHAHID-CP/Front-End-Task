import React from 'react';
import { PiStorefront } from "react-icons/pi";
import { CiClock2 } from "react-icons/ci";
import { IoMdBicycle } from "react-icons/io";
import { MdAddCircle } from "react-icons/md";



const foods = [
  {
    name: 'Burger King',
    image: 'https://i.ibb.co.com/MyXvKdhh/image-resize.png',
  },
  {
    name: "Vienna's Delight",
    image: 'https://i.ibb.co.com/HLkxmJP7/image-resize-1.png',
  },
  {
    name: 'AlpenFlair Bistro',
    image: 'https://i.ibb.co.com/Ps0yhhJD/image-resize-2.png',
  },
  {
    name: "Mozart's Table",
    image: 'https://i.ibb.co.com/G3PZfKjQ/image-resize-3.png',
  },
];

const RestCard = () => {
    return (
        <>
                {foods.map((food) => (
                <div key={food.name} className="bg-white rounded-2xl overflow-hidden  shadow-md hover:shadow-lg ">
                  {/* Food Image */}
                  <div className="h-40 bg-gray-200 overflow-hidden">
                    <img 
                      src={food.image} 
                      alt='logo'
                      className="w-full h-full object-cover"
                    />
                  </div>
        
                  {/* Content */}
                  <div className="p-4">
                    <div className=''>
                        <h3 className="text-lg w-4/6 font-semibold text-gray-700 mb-1">{food.name}</h3>
                    </div>
        
                    
                    {/* Rating */}
                    <div className="flex items-center justify-between">
                      <div>
                       <div className='flex gap-6 text-sm'>
                        <p className='flex items-center gap-1'><CiClock2></CiClock2><span className='text-[#ed6a24]'>20-30 min</span></p><p className='flex items-center gap-1'><IoMdBicycle></IoMdBicycle> <span className='text-[#ed6a24]'>Delivery Fee €10 </span></p>
                       </div>
                       <div className='text-sm pt-2 text-gray-500'> Pizza | Burger | Pasta | Chiken Fry</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
                </>
    );
};

export default RestCard;