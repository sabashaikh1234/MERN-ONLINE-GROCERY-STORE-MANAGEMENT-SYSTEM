import { ShoppingCart } from "lucide-react"
import { Link } from "react-router"

const ProductNotFound = ({ searchActive }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 space-y-6 max-w-md mx-auto text-center">

      {/* Icon */}
      <div className="bg-primary/10 rounded-full p-8">
        <ShoppingCart className="size-10 text-primary" />
      </div>

      {/* Heading */}
      <h3 className="text-2xl font-bold">
        {searchActive ? "No matching product found" : "No products yet"}
      </h3>

      {/* Description */}
      {searchActive ? (
        <p className="text-base-content/70">
          Try adjusting your search or filters.
        </p>
      ) : (
        <>
          <p className="text-base-content/70">
            Ready to add products? Add your first product to the catalog.
          </p>
          <Link to="/create" className="btn btn-primary">
            Add First Product
          </Link>
        </>
      )}

    </div>
  )
}

export default ProductNotFound