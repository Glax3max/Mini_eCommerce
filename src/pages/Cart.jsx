import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Products from '../components/Products'
import { remove } from '../store/cartSlice'



function Cart() {
  const cartItems = useSelector((state)=>state.cart)
  const dispatch = useDispatch()

  const handleRemove = (productId) => {
      dispatch(remove(productId))
  }
  console.log(cartItems)
  return (
    <div>

      <h3>Cart</h3>
      <div className='cart-items'>
       {cartItems.map((product)=>(
            <div  className='flex flex-col justify-center items-center w-60 h-55 rounded-lg pt-2 pb-2 text-center bg-white m-3' key={product.id}>
                <img src={product.image} className="w-20 h-20 object-contain p-2" alt=" "/>
                <h4 className='text-sm font-bold p-2 '>{product.title}</h4>
                <h5 className='text-xs font-bold p-2'>{product.price}</h5>
                <button className='bg-red-600 text-white text-xs p-1 pl-2 pr-2 rounded-sm cursor-pointer' onClick={()=> handleRemove(product.id)}>remove</button>
            </div>
        ))}
      </div>
    </div>
  )
}

export default Cart