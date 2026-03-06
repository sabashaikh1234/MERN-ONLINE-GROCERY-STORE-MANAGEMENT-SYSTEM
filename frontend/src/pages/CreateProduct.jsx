import React, { useState } from "react"
import { Link, useNavigate } from "react-router"
import api from "../lib/axios"
import toast from "react-hot-toast"
import { ArrowLeftIcon } from "lucide-react"

const CreateProduct = () => {
  const [productName, setProductName] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [brand, setBrand] = useState("")
  const [price, setPrice] = useState("")
  const [stockAvailable, setStockAvailable] = useState(false)
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      
      const payload = {
        product_name: productName,
        product_description: description,
        category,
        brand,
        price: Number(price),
        stockAvailable,
      }

      console.log("Sending payload:", payload) 

      await api.post("/products", payload)

      toast.success("Product created successfully!")
      navigate("/") 
    } catch (error) {
      console.log("Error creating product:", error.response?.data || error)
      toast.error("Failed to create product.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to="/" className=" btn btn-ghost mb-6 flex items-center gap-2">
            <ArrowLeftIcon className="size-5" /> Back to Products
          </Link>

          <div className="card bg-base-100 shadow-lg">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">Create New Product</h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Product Name */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Product Name</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter product name"
                    className="input input-bordered"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    required
                  />
                </div>

                {/* Description */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Description</span>
                  </label>
                  <textarea
                    placeholder="Enter description"
                    className="input input-bordered h-24"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                </div>

                {/* Category */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Category</span>
                  </label>
                  <select
                    className="input input-bordered cursor-pointer"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                  >
                    <option value=""disabled>Select Category</option>
                    <option value="fruits">Fruits</option>
                    <option value="vegetables">Vegetables</option>
                    <option value="dairy product">Dairy Product</option>
                    <option value="grains">Grains</option>
                    <option value="snacks">Snacks</option>
                    
                  </select>
                </div>

                {/* Brand */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Brand</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter brand"
                    className="input input-bordered"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    required
                  />
                </div>

                {/* Price */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Price</span>
                  </label>
                  <input
                    type="number"
                    placeholder="Enter price"
                    className="input input-bordered"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>

                {/* Stock Available */}
                <div className="form-control">
                  <label className="cursor-pointer flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={stockAvailable}
                      onChange={(e) => setStockAvailable(e.target.checked)}
                      className="checkbox"
                    />
                    <span className="label-text">Stock Available</span>
                  </label>
                </div>

                {/* Submit */}
                <div className="card-actions justify-end">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? "Creating..." : "Create Product"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateProduct