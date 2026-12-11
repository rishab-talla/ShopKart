import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import {Link} from 'react-router-dom'

export const ProductItem = ({id, image, name, price}) => {
    const {currency} = useContext(ShopContext);
  return (
    <Link to={`/products/${id}`} className='text-gray-700 cursor-pointer bg-gray-50 rounded-2xl 
    '>
        <div className='overflow-hidden rounded-t-2xl'>
            <img className='transition ease-in-out hover:scale-107 duration-300' src={image[0]} alt="" />
        </div>
        <div className='p-3 pt-0'>
            <p className='pt-3 pb-1 text-sm'>{name}</p>
            <p className='font-medium text-sm'>{currency}{price}</p>
        </div>
       
    </Link>
  )
}
