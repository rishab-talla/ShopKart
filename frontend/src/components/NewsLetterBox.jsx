import React from 'react'

const NewsLetterBox = () => {

    const onSubmitHandler = (e) => {
        e.preventDefault();
    }
  return (
    <div className='py-3 w-1/2 m-auto text-center mb-3'>
        <h1 className='text-[1.4rem] text-gray-700 text-center font-bold mb-0 pb-0'>Subscribe now & get 20% off</h1>
        <p className='my-5 text-sm text-gray-400'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>

        <form onSubmit={onSubmitHandler} className='w-full flex items-center gap-3' action="">
            <input className='w-3/4 rounded-[5px] outline-1 text-sm px-4 py-2' type="email" placeholder='Enter your email' required/>
            <button type='submit' className='rounded-[5px] bg-gray-700 text-white px-2 py-2 text-sm cursor-pointer'>Subscribe</button>
        </form>
    </div>
  )
}

export default NewsLetterBox