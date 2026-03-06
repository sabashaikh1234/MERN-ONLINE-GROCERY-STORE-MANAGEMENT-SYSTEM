import React from 'react'
import { Route, Routes } from "react-router"
import HomePage from "./pages/HomePage"
import CreateProduct from "./pages/CreateProduct"
import ProductDetail from "./pages/ProductDetail"


const App = () => {
  return (
    <div>
      <Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/create" element={<CreateProduct />} />
  <Route path="/product/:id" element={<ProductDetail />} />
</Routes>
    
    </div>
  )
}

export default App

