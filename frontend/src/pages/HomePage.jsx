import React, { useEffect, useState } from "react"
import Navbar from "../components/Navbar.jsx"
import ProductCard from "../components/ProductCard.jsx"
import ProductNotFound from "../components/ProductNotFound.jsx"
import api from "../lib/axios"
import toast from "react-hot-toast"

const HomePage = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("")
  const [sortOrder, setSortOrder] = useState("")
  const [stockFilter, setStockFilter] = useState("all") 

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products")
        setProducts(res.data)
      } catch (error) {
        console.log(error)
        toast.error("Failed to load products")
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const filteredProducts = products
    .filter((p) =>
      p.product_name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((p) =>
      categoryFilter ? p.category === categoryFilter : true
    )
    .filter((p) => {
      if (stockFilter === "inStock") return p.stockAvailable
      if (stockFilter === "outOfStock") return !p.stockAvailable
      return true
    })
    .sort((a, b) => {
      if (sortOrder === "asc") return a.price - b.price
      if (sortOrder === "desc") return b.price - a.price
      return 0
    })

  return (
    <div className="min-h-screen bg-base-200">
      
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        stockFilter={stockFilter}
        setStockFilter={setStockFilter}
      />

      <div className="max-w-7xl mx-auto p-4 mt-6">

        
        {loading && (
          <div className="text-center text-primary py-10">Loading products ...</div>
        )}

        
        {!loading && filteredProducts.length === 0 && (
          <ProductNotFound searchActive={searchTerm !== ""}/>
        )}

        
        {!loading && filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                setProducts={setProducts}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default HomePage