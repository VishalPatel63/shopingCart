import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';
 const Cart = () => {

  const {cart} = useSelector((state) => state);
  console.log("printing cart item");
  console.log(cart);
  const [totalAmount,setTotalAmount] =  useState(0);

  useEffect( () =>{
setTotalAmount( cart.reduce( (acc,curr) => acc + curr.price,0));  // 0 default value(initial value hoti hai)
// jab cart ke inside change hoga tabhi hme value change karna hai
  },[cart])
  return (
    <div className=''>

   {
    cart.length >0?
    (<div className='flex justify-center gap-20 mt-[50px]  '>
     <div>
      {
        cart.map((item,index) =>{
          return <CartItem key={item.id} item={item} itemIndex={index}></CartItem>
        })
      }
     </div>

    <div className='  flex flex-col justify-between '>

      <div className='flex flex-col'>
        <div className='uppercase text-gray-700 font-semibold'>Your Cart</div>
        <div className='uppercase font-bold text-3xl text-green-700'>Summary</div>
        <p className='mt-3'>
          <span className='text-gray-700 font-normal text-lg '>Total Item :{cart.length}</span>
        </p>
      </div>

      <div className='flex flex-col mb-20'>
        <p className='text-gray-700 font-bold text-lg '>Total Amount :<span className='text-gray-900'>${totalAmount}</span></p>
        <div className='  bg-green-800 p-3 w-72 rounded-md mt-6 hover:bg-green-900 transition-all duration-300 hover:shadow-md hover:shadow-gray-800 '>
         <p className='font-bold text-white text-center'>CheckOut Now</p> 
        </div>
      </div>
    </div>
    </div>):
    (<div className=' w-full h-screen flex flex-col justify-center items-center'>
      <h1 className='text-3xl '>cart empty</h1>
      {/* navLink or Link koi bhi sue kar sakte hai */}
      <Link to={"/"}>
      <div className='  bg-green-800 p-3 w-72 rounded-md mt-6 hover:bg-green-900 transition-all duration-300 hover:shadow-md hover:shadow-gray-800 '>
      <p className='font-bold text-white text-center'>Shop Now</p> 
      </div>
      </Link>
      </div>)
   }


    </div>

    
  )
}

export default Cart 