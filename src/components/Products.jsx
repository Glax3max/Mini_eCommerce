import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { add } from '../store/cartSlice';

function Products() {
    const [products,setProducts] = useState([])
    const dispatch = useDispatch();
    useEffect(()=> {
        
        const fetchProduct = async () => {
            const data = await fetch('https://fakestoreapi.com/products')
                                    .then(response => response.json());
            setProducts(data);
        }
        fetchProduct();
    },[])

    const handleAdd = (product) => {
        dispatch(add(product))
    }
    return (
    <div className='flex flex-wrap justify-center'>
        {products.map(product=>(
            <div className='flex flex-col justify-center items-center w-60 h-55 rounded-lg pt-2 pb-2 text-center bg-white m-3' key={product.id}>
                <img src={product.image} className="w-20 h-20 object-contain p-2" alt=" "/>
                <h4 className='text-sm font-bold p-2 '>{product.title}</h4>
                <h5 className='text-xs font-bold p-2'>{product.price}</h5>
                <button className='bg-lime-950 text-white text-xs p-1 pl-2 pr-2 rounded-sm cursor-pointer' onClick={()=> handleAdd(product)}>Add to cart</button>
            </div>
        ))}
    </div>
    
  )
}

export default Products