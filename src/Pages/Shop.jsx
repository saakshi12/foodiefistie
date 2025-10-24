import React, { useState } from 'react'
import ProductCard from '../components/ProductCard';
import {products} from '../Utils/Data';
import empty from '../assets/empty.jpg';
import { FaFilter } from 'react-icons/fa';

const Shop = () => {
  const [priceRange, setPriceRange] = useState([0,500]);
  const [search,setSeacrh] = useState("");
  const [category, setCategory] = useState('')
  const [openFilter, setOpenFilter] = useState(false)

  const toggleFilter = () => {
    setOpenFilter(!openFilter)
  }

  const filterProducts = products.filter((itemss) => 
    itemss.name.toLowerCase().includes(search.toLowerCase()) && (category === "" || itemss.category === category) && itemss.price >= priceRange[0] && itemss.price <= priceRange[1]
  )

  return (
    <div className='max-w-6xl mx-auto flex flex-col lg:gap-6 my-7 lg:mt-28 mt-24 h-max'>
      <div className='col-span-1 p-4 bg-gray-100 h-max rounded-lg fixed w-[280px] mb-10 hidden md:block'>
        <h2 className='text-lg font-semibold mb-4'></h2>
        <input
          placeholder='Search...'
          className='mb-4 bg-white p-2 w-full rounded-md'
          value={search}
          onChange={(e) => setSeacrh(e.target.value)}
        />
        <select className='w-full p-2 border rounded mb-4' onChange={(e)=> setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Fruits">Fruits</option>
          <option value="Dairy">Dairy</option>
          <option value="Bakery">Bakery</option>
          <option value="Vegetables">Vegetables</option>
          <option value="Meat">Meat</option>
        </select>
        <div className='mb-4'>
          <label>Price Range: ₹{priceRange[0]}-₹{priceRange[1]}</label>
          <input type='range' min="0" max="500" value={priceRange[1]} onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])} />
        </div>
        <button className='bg-red-500 px-3 py-1 rounded-md text-white cursor-pointer' onClick={() => {setSeacrh(''); setCategory(''); setPriceRange(0,500)}}>Reset Filters</button>
      </div>
      {/* Mobile filter */}
      <div className={`md:hiddden bg-gray-100 flex justify-between itenas-center mx-4 px-4 py-3 ${openFilter ? "rounded-t-md":"rounded-md"}`}>
        <h1 className='font-semibold'>Filters</h1>
        <FaFilter onClick={toggleFilter} />
      </div>
      {
        openFilter ? <div className='bg-gray-100 p-4 mx-4 rounded-b-md md:hidden'>
          <input
            placeholder='Search...'
            className='mb-4 bg-white p-2 w-full rounded-md'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className='w-full p-2 border rounded mb-4'
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Fruits">Fruits</option>
            <option value="Dairy">Dairy</option>
            <option value="Bakery">Bakery</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Meat">Meat</option>
          </select>
          <div className='mb-4 flex flex-col gap-2'>
            <label>Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}</label>
            <input type="range" min="0" max="500" value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              className='w-[150px]'
            />
          </div>
          <button
            className='bg-red-500 px-3 py-1 rounded-md text-white cursor-pointer'
            onClick={() => { setSearch(''); setCategory(''); setPriceRange([0, 500]) }}
          >Reset Filters</button>
        </div> : <div></div>
      }

      {/* products section  */}
      {
        filterProducts.length > 0 ? (
          <div className='col-span-3 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:ml-[300px] px-4 md:px-0 mt-6 md:mt-0'>
            {
            filterProducts.map((product) => {
              return <ProductCard key={product.id} item={product} />
              })
            }
          </div>
        ) : (
          <div className='lg:ml-[300px] flex justify-center'>
            <img src={empty} alt='' className='w-[500px]' />
          </div>
        )
      }
    </div>
  )
}

export default Shop