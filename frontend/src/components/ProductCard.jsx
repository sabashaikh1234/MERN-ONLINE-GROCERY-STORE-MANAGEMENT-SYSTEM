import { Link, useLocation } from "react-router"
import {  Tag, ShoppingCart, Edit2, Trash2, ScrollIcon, ShoppingBag } from "lucide-react"
import { useState } from "react"
import api from "../lib/axios.js"
import toast from "react-hot-toast"
import { formatDate } from "../lib/utils.js"

const ProductCard = ({ product, setProducts }) => {
  const [showModal, setShowModal] = useState(false)
  const location = useLocation()
  const isActive = location.pathname === `/product/${product._id}`

  const handleDelete = async () => {
    try {
      await api.delete(`/products/${product._id}`)
      setProducts(prev => prev.filter(p => p._id !== product._id))
      toast.success("Product deleted successfully")
    } catch {
      toast.error("Failed to delete product")
    } finally {
      setShowModal(false)
    }
  }

  return (
    <>
      <Link
        to={`/product/${product._id}`}
        className={`relative block rounded-xl bg-base-100 p-4 border transition-all duration-200
          ${isActive ? "border-primary shadow-lg" : "border-base-300"} hover:border-primary hover:shadow-xl`}>
      
      
        <div className="flex justify-between items-start mb-2">
          <p className="text-xs text-base-content/80 truncate">{product._id}</p>
          <span className={`badge ${product.stockAvailable ? "badge-success" : "badge-error"}`}>
            {product.stockAvailable ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-3">
            <ShoppingCart className="size-6 text-primary" />
            <p className="font-bold text-lg">{product.product_name}</p>
          </div>

      
        <div className="flex items-center gap-2 mt-5">
         <ScrollIcon className="size-4 text-green-700"/>
          <p className="text-sm text-base-content/75 line-clamp-3">
          <span className="text-base-content/50">Description:</span>{" "}
            {product.product_description}
            </p>
        </div>

        
          <div className="flex flex-col gap-2 mt-10">
          <span className="flex items-center gap-2 text-sm text-base-content/80 line-clamp-3">
          <ShoppingBag className="size-4 text-green-700 w-4 h-4 text-base-content/80" />
            <span className="text-base-content/50">Category:</span>{" "}
             {product.category}
            </span>

             <span className="flex items-center gap-2 text-sm text-base-content/80 line-clamp-3 mb-3">
            <Tag className="size-4 text-green-700 w-4 h-4 text-base-content/80" />
             <span className="text-base-content/50">Brand:</span>{" "}
             {product.brand}
             </span>
             </div>
             
        
        <p className="text-lg font-bold">Rs.{product.price}</p>
         </div>
         
        
         <p className="text-bold text-base-content/90 font-semibold mt-5">
         {formatDate(new Date(product.createdAt))}
          </p>
      

        
        <div className="flex justify-end gap-2 mt-2">
          <Edit2 className="size-4 text-yellow-800 hover:scale-110 transition" />
          <button onClick={(e) => { e.preventDefault(); setShowModal(true) }}>
            <Trash2 className="size-4 text-red-900 hover:scale-110 transition" />
          </button>
        </div>
      </Link>

      
      {showModal && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg text-error flex items-center gap-2">
              <Trash2 className="size-5" /> Delete Product
            </h3>
            <p className="py-4 text-base-content/70">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-base-content">"{product.product_name}"</span>?
              <br /> This action cannot be undone.
            </p>
            <div className="modal-action">
              <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-error flex items-center gap-2" onClick={handleDelete}>
                <Trash2 className="size-4" /> Delete
              </button>
            </div>
          </div>
        </dialog>
      )}
    </>
  )
}

export default ProductCard