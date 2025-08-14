import React from 'react'
import {toast} from 'react-hot-toast';
import { RiDeleteBin6Fill } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import {remove} from "../redux/Slices/CartSlice"
 const CartItem = ({item}) => {
    const dispatch = useDispatch();
    const removeFromCart =()=>{
        dispatch(remove(item.id));
        toast.error("Item remove");
    }
  return (
    <div className=''>
        <div className='flex flex-row border-b-2 border-gray-500 mb-5 pb-6'>
            <div className='h-[180px]'>
                <img src={item.image} className='h-full '/>
            </div>
            <div className='flex flex-col pl-6 '>
                <h1 className='text-gray-700 font-semibold text-lg w-[315px] text-left   mt-1'>{item.title}</h1>
                <h1 className='w-[315px] text-gray-600 font-normal text-[15px] text-left mt-4'>{item.description.split(" ").slice(0,15).join(" ") + "..."}</h1>

                <div className=' flex justify-between gap-12 items-center  mt-7' >
                    <p className='text-green-600 font-semibold '>${item.price}</p>

                    <div onClick={removeFromCart} className='h-[40px] w-[40px] rounded-full bg-red-200 relative ml-3'>
                        <RiDeleteBin6Fill className='absolute top-3 left-3 ' />
                        </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default CartItem
