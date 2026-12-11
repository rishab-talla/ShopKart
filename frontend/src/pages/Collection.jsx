import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import { ProductItem } from '../components/ProductItem';

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(true);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [sortType, setSortType] = useState("relevant");


  // Handle Categories
  //   const toggleCategory = (e) => {
  //   if(!category.includes(e.target.value)) {
  //       setCategory([...category, e.target.value])
  //   }

  //   else{
  //       const remainingCategories = category.filter((item) => item !== e.target.value);
  //       setCategory(remainingCategories);
  //   }

  // }

  // Handle SubCategories
  // const toggleSubCategory = (e) => {
  //   if(!subCategory.includes(e.target.value)) {
  //       setSubCategory([...subCategory, e.target.value])
  //   }

  //   else{
  //       const remainingSubCategories = subCategory.filter((item) => item !== e.target.value);
  //       setSubCategory(remainingSubCategories);
  //   }

  // }




  //      Handle Categories
  const toggleCategory = (e) => {
    if (!category.includes(e.target.value)) {
      setCategory([...category, e.target.value])
    }

    else {
      const remainingCategories = category.filter((item) => item !== e.target.value);
      setCategory(remainingCategories);
    }

  }

  //  Handle SubCategories
  const toggleSubCategory = (e) => {
    if (!subCategory.includes(e.target.value)) {
      setSubCategory([...subCategory, e.target.value])
    }

    else {
      const remainingSubCategories = subCategory.filter((item) => item !== e.target.value);
      setSubCategory(remainingSubCategories);
    }

  }


  const applyFilterAndSort = () => {
    let productsCopy = products.slice();

      if(showSearch && search) {
        productsCopy = productsCopy.filter((product) => product.name.toLowerCase().includes(search.toLowerCase()))
      }

      if (category.length > 0) {
        productsCopy = productsCopy.filter((product) => category.includes(product.category));
      }

      if (subCategory.length > 0) {
        productsCopy = productsCopy.filter((product) => subCategory.includes(product.subCategory));
      }

      if(sortType === 'low-high') {
         productsCopy.sort((a,b) => a.price - b.price);
      }
  
      else if(sortType === 'high-low') {
        productsCopy.sort((a,b) => b.price - a.price);
     }

      setFilteredProducts(productsCopy);

  }


  const clearFilters = () => {
    setCategory([]);
    setSubCategory([]);
  }

  // useEffect(() => {
  //   setFilteredProducts(products);
  // },[])

  useEffect(() => {
    applyFilterAndSort();
  }, [category, subCategory, sortType, products, search, showSearch])


  return (
    <div>

      <div className='flex flex-row gap-20'>
        <div className='flex flex-col my-4 mb-8'>
          {/* Filter Section */}
          <div className='min-w-60 border border-gray-300 p-4 flex flex-col gap-2 rounded-[5px]'>
            <p className='text-xl'>Categories</p>
            {/* Categories Section */}
            <div className={`flex flex-col gap-2 ${showFilter ? '' : 'hidden'}`}>
            <p className='text-gray-500 text-sm flex items-center gap-3'>
                <input className='w-3' checked={(category.length === 0 && subCategory.length === 0) } type="checkbox" value={"All"} onChange={clearFilters} /> All
              </p>
              <p className='text-gray-500 text-sm flex items-center gap-3'>
                <input className='w-3' type="checkbox" checked={category.includes("Men")} value={"Men"} onChange={toggleCategory} /> Men
              </p>
              <p className='text-gray-500 text-sm flex items-center gap-3'>
                <input className='w-3' type="checkbox" checked={category.includes("Women")} value={"Women"} onChange={toggleCategory} /> Women
              </p>
              <p className='text-gray-500 text-sm flex items-center gap-3'>
                <input className='w-3' type="checkbox" checked={category.includes("Kids")} value={"Kids"} onChange={toggleCategory} /> Kids
              </p>
            </div>
          </div>

          <div className='min-w-60 border border-gray-300 p-4 flex flex-col gap-2 rounded-[5px] mt-4'>
            <p className='text-xl'>Sub Categories</p>
            {/* Sub Categories Section */}
            <div className={`flex flex-col gap-2 ${showFilter ? '' : 'hidden'}`}>
              <p className='text-gray-500 text-sm flex items-center gap-3'>
                <input className='w-3' type="checkbox" checked={subCategory.includes("Topwear")} value={"Topwear"} onChange={toggleSubCategory} /> Top Wear
              </p>
              <p className='text-gray-500 text-sm flex items-center gap-3'>
                <input className='w-3' type="checkbox" checked={subCategory.includes("Bottomwear")} value={"Bottomwear"} onChange={toggleSubCategory} /> Bottom Wear
              </p>
              <p className='text-gray-500 text-sm flex items-center gap-3'>
                <input className='w-3' type="checkbox" checked={subCategory.includes("Winterwear")} value={"Winterwear"} onChange={toggleSubCategory} /> Winter Wear
              </p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className='flex-1 gap-y-10'>
          <div className='flex flex-row justify-between text-2xl'>
            <Title text1={"ALL"} text2={"COLLECTIONS"} />

            <select onClick={(e) => setSortType(e.target.value)} className='text-xs border-2 border-gray-300 px-2'>
              <option value="relevant">Sort by: Relevant</option>
              <option value="low-high">Sort by: Low to High</option>
              <option value="high-low">Sort by: High to Low</option>
            </select>
          </div>

          {/* Rendering the Products */}
          <div className='grid grid-cols-3 gap-10 my-10'>
            {
              filteredProducts.map((product, index) => (
                <ProductItem key={product._id} id={product._id} image={product.image} name={product.name} price={product.price} />
              ))
            }
          </div>
        </div>
      </div>

    </div>
  )
}

export default Collection