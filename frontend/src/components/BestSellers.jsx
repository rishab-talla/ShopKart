import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { ProductItem } from './ProductItem';
import Title from './Title';

const BestSellers = () => {
    const {products} = useContext(ShopContext);
    const [bestSeller, setBestSeller] = useState([]);

    useEffect(()=>{
        const bestSellerProducts = products.filter((product) => (product.bestseller))
        setBestSeller(bestSellerProducts.slice(0,5));
    },[])

  return (
    <div>
        <div className='text-center py-8 text-3xl'>
            <Title text1={"BEST"} text2={"SELLERS"}/>
            <p className='text-gray-600 w-3/4 m-auto text-xs sm:text-sm md:text-base'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis quas recusandae officiis id error. Eligendi vero voluptatum ducimus accusantium ex incidunt, veritatis corporis itaque rerum. Provident magni mollitia libero inventore.
            </p>
        </div>

        {/* Rendering Best Seller Products */}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-6'>
            {
                bestSeller.map((product,index) => (
                    <ProductItem key={index} id={product._id} name={product.name} image={product.image} price={product.price} />
                ))
            }
        </div>
    </div>
  )
}

export default BestSellers;