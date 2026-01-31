import React from 'react';
import { PiStorefront } from "react-icons/pi";
import { CiClock2 } from "react-icons/ci";
import { IoMdBicycle } from "react-icons/io";
import { MdAddCircle } from "react-icons/md";



const foods = [
  {
    name: 'Burger With Emmental Cheese',
    restaurant: 'Burger King',
    price: '€49.99',
    originalPrice: '€44.99',
    image: 'https://i.ibb.co.com/yBn3Ch49/image-resize.png',
  },
  {
    name: 'Tandoori Chicken',
    restaurant: 'Burger King',
    price: '€49.99',
    originalPrice: '€44.99',
    image: 'https://i.ibb.co.com/23FN34xV/image-resize-1.png',
  },
  {
    name: 'Döner Kebab',
    restaurant: 'Burger King',
    price: '€49.99',
    originalPrice: '€44.99',
    image: 'https://i.ibb.co.com/mVHbGwZB/image-resize-2.png',
  },
  {
    name: 'Pepperoni Pizza Slice',
    restaurant: 'Burger King',
    price: '€49.99',
    originalPrice: '€44.99',
    image: 'https://i.ibb.co.com/rGzsHZZZ/image-resize-3.png',
  },
];
const PopularCard = () => {
    return (
        <>
        {foods.map((food) => (
        <div key={food.name} className="bg-white rounded-2xl overflow-hidden  shadow-md hover:shadow-lg ">
          {/* Food Image */}
          <div className="h-40 bg-gray-200 overflow-hidden">
            <img 
              src={food.image} 
              alt={food.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="p-4">
            <div className='flex items-center justify-between'>
                <h3 className="text-lg w-4/6 font-semibold text-gray-700 mb-1">{food.name}</h3>
                {/* Price */}
                <div className="">
                        <div className="text-sm text-gray-400 line-through">{food.originalPrice}</div>
                        <div className="text-lg font-bold text-orange-500">{food.price}</div>
                </div>
            </div>

            
            {/* Rating */}
            <div className="flex items-center justify-between">
              <div>
               <div className='flex gap-2 items-center mb-2 text-gray-700'>
                <PiStorefront></PiStorefront>
                <p className=" font-medium">{food.restaurant}</p>
               </div>
               <div className='flex gap-6 text-sm text-gray-700'>
                <p className='flex items-center gap-1'><CiClock2></CiClock2>30min</p><p className='flex items-center gap-1'><IoMdBicycle></IoMdBicycle> $03</p>
               </div>
              </div>
              <button className="">
                <MdAddCircle color='#ed6923' size={40}></MdAddCircle>
              </button>
            </div>
          </div>
        </div>
      ))}
        </>
    );
};

export default PopularCard;