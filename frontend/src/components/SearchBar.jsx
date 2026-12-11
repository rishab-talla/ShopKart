import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useLocation } from 'react-router-dom';

const SearchBar = () => {

    const {search, setSearch, showSearch, setShowSearch} = useContext(ShopContext);
    const location = useLocation();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if(location.pathname.includes('collection')){
            setVisible(true);   
        }

        else{
            setVisible(false);
        }
    },[location])

  return showSearch && visible ? (
    <div className='flex flex-row gap-4 items-center mb-6 '>
        <div className='flex flex-row justify-between items-center w-100 ml-[30%] pl-4 pr-2 py-1 border border-gray-300 rounded-2xl'>
            <input value={search} onChange={(e) => (setSearch(e.target.value))} className='w-full outline-none border-none text-sm' type="text" placeholder='Search for Products...' />
            <i className="fa-solid fa-magnifying-glass hover:cursor-pointer "></i>
        </div>
        <i onClick={() => setShowSearch(false)} className="fa-solid fa-x hover:cursor-pointer"></i>
    </div>
  ) : null
}

export default SearchBar