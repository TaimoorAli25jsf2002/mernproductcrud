import { useEffect, useState } from "react"; 
import API from "./api/api"; 
import ProductForm from "./components/ProductForm"; 
import ProductTable from "./components/ProductTable"; 
export default function App() { 
const [products, setProducts] = useState([]); 
const fetchProducts = async () => { 
const res = await API.get("/"); 
setProducts(res.data); 
}; 
useEffect(() => { 
fetchProducts(); 
}, []); 
return ( 
<div className="max-w-4xl mx-auto p-8"> 
<h1 className="text-3xl font-bold text-center mb-4"> MERN CRUD App</h1> 
<ProductForm refreshProducts={fetchProducts} /> 
<ProductTable products={products} refreshProducts={fetchProducts} /> 
</div> 
); 
} 