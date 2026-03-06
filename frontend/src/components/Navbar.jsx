import React from 'react'
import { Link } from 'react-router'
import { PlusIcon, ShoppingBagIcon, SearchIcon, ChevronDown } from 'lucide-react'

const Navbar = ({
  searchTerm, setSearchTerm,
  categoryFilter, setCategoryFilter,
  sortOrder, setSortOrder,
  stockFilter, setStockFilter
}) => {
  return (
    <header className='bg-sky-900 backdrop-blur-md border-b border-white/20 shadow-lg py-4'>
      <div className='max-w-7xl mx-auto px-6 flex flex-col'>

        
        <div className='flex items-center justify-between w-full'>

          
          <div className='flex items-center gap-2'>
            <ShoppingBagIcon className='w-7 h-7 text-white'/>
            <h1 className='text-xl md:text-3xl font-extrabold text-white tracking-wide'>
              ONLINE GROCERY STORE <br className='md:hidden'/> MANAGEMENT SYSTEM
            </h1>
          </div>

          
          <div className='flex items-center gap-2'>
            <div className="relative w-36">
              <select
                value={stockFilter}
                onChange={(e) => setStockFilter(e.target.value)}
                className="input input-bordered w-full text-sm appearance-none pr-8"
              >
                <option value="all">Stock Available</option>
                <option value="inStock">In Stock</option>
                <option value="outOfStock">Out of Stock</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500" />
            </div>

            <Link to={"/create"} className="btn btn-primary font-semibold text-black-900 flex items-center gap-1">
              <PlusIcon className='w-4 h-4'/>
              Add Product
            </Link>
          </div>
        </div>

        
        <div className='flex flex-col md:flex-row items-center justify-start gap-4 mt-4 w-full'>
          <div className="relative w-64 md:w-64">
            <SearchIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"/>
            <input
              type="text"
              placeholder="Search by Product Name"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input input-bordered w-full pl-10 text-sm md:text-base text-gray-800 placeholder-gray-500"
            />
          </div>

          <div className="relative w-40 md:w-40">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="input input-bordered w-full text-sm appearance-none pr-8"
            >
              <option value="">All Categories</option>
              <option value="fruits">Fruits</option>
              <option value="vegetables">Vegetables</option>
              <option value="dairy product">Dairy</option>
              <option value="grains">Grains</option>
              <option value="snacks">Snacks</option>
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500" />
          </div>

          <div className="relative w-40 md:w-40">
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="input input-bordered w-full text-sm appearance-none pr-8"
            >
              <option value="">Sort by Price</option>
              <option value="asc">Low to High</option>
              <option value="desc">High to Low</option>
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500" />
          </div>
        </div>

      </div>
    </header>
  )
}

export default Navbar