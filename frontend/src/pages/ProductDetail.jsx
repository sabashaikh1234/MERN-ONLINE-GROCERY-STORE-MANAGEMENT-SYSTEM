import React, { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router"
import api from "../lib/axios"
import toast from "react-hot-toast"
import { LoaderIcon, Trash2Icon, ArrowLeftIcon } from "lucide-react"

const ProductDetailPage = () => {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`)
        setProduct(res.data)
      } catch (error) {
        console.error("Error fetching product", error)
        toast.error("Failed to fetch the product")
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this product?")) return
    try {
      await api.delete(`/products/${id}`)
      toast.success("Product deleted successfully")
      navigate("/")
    } catch (error) {
      console.error("Error deleting product", error)
      toast.error("Failed to delete product")
    }
  }

  const handleSave = async () => {
    if (!product.product_name.trim() || !product.brand.trim()) {
      toast.error("Please add product name and brand")
      return
    }
    setSaving(true)
    try {
      await api.put(`/products/${id}`, {
        product_name: product.product_name,
        product_description: product.product_description,
        category: product.category,
        brand: product.brand,
        price: Number(product.price),
        stockAvailable: product.stockAvailable
      })
      toast.success("Product updated successfully")
      navigate("/")
    } catch (error) {
      console.error("Error updating product", error)
      toast.error("Failed to update product")
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* HEADER */}
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="btn btn-ghost">
              <ArrowLeftIcon className="h-5 w-5" /> Back to Products
            </Link>
            <button onClick={handleDelete} className="btn btn-error btn-outline">
              <Trash2Icon className="h-5 w-5" /> Delete Product
            </button>
          </div>

          {/* FORM CARD */}
          <div className="card bg-base-100 shadow-lg">
            <div className="card-body">
              {/* Product Name */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Product Name</span>
                </label>
                <input
                  type="text"
                  placeholder="Product name"
                  className="input input-bordered"
                  value={product.product_name}
                  onChange={(e) => setProduct({ ...product, product_name: e.target.value })}
                />
              </div>

              {/* Description */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Description</span>
                </label>
                <textarea
                  placeholder="Product description"
                  className="input input-bordered"
                  value={product.product_description}
                  onChange={(e) =>
                    setProduct({ ...product, product_description: e.target.value })
                  }
                />
              </div>

              {/* Category */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Category</span>
                </label>
                <select
                  className="input input-bordered cursor-pointer"
                  value={product.category}
                  onChange={(e) => setProduct({ ...product, category: e.target.value })}
                >
                  <option value="fruits">Fruits</option>
                  <option value="vegetables">Vegetables</option>
                  <option value="dairy product">Dairy Product</option>
                  <option value="grains">Grains</option>
                  <option value="snacks">Snacks</option>
                </select>
              </div>

              {/* Brand */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Brand</span>
                </label>
                <input
                  type="text"
                  placeholder="Brand"
                  className="input input-bordered"
                  value={product.brand}
                  onChange={(e) => setProduct({ ...product, brand: e.target.value })}
                />
              </div>

              {/* Price */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Price</span>
                </label>
                <input
                  type="number"
                  placeholder="Price"
                  className="input input-bordered"
                  value={product.price}
                  onChange={(e) => setProduct({ ...product, price: e.target.value })}
                />
              </div>

              {/* Stock Available */}
              <div className="form-control mb-6">
                <label className="cursor-pointer flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={product.stockAvailable}
                    onChange={(e) =>
                      setProduct({ ...product, stockAvailable: e.target.checked })
                    }
                    className="checkbox"
                  />
                  <span className="label-text">Stock Available</span>
                </label>
              </div>

              {/* ACTION */}
              <div className="card-actions justify-end">
                <button
                  className="btn btn-primary"
                  disabled={saving}
                  onClick={handleSave}
                >
                  {saving ? "Saving ..." : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage