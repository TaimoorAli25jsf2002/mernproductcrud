import { useState } from "react"; 
import API from "../api/api"; 
export default function ProductForm({ refreshProducts }) { 
const [form, setForm] = useState({ name: "", price: "", category: "" }); 
const handleChange = e => { 
setForm({ ...form, [e.target.name]: e.target.value }); 
}; 
const handleSubmit = async e => { 
e.preventDefault(); 
await API.post("/", form); 
setForm({ name: "", price: "", category: "" }); 
refreshProducts(); 
}; 
return ( 
<form onSubmit={handleSubmit} className="p-4 bg-white shadow rounded-xl 
mb-6"> 
<input name="name" value={form.name} onChange={handleChange} 
placeholder="Name" className="border p-2 m-2" /> 
<input name="price" value={form.price} onChange={handleChange} 
placeholder="Price" className="border p-2 m-2" /> 
<input name="category" value={form.category} onChange={handleChange} 
placeholder="Category" className="border p-2 m-2" /> 
<button className="bg-blue-600 text-white p-2 rounded">Add 
Product</button> 
</form> 
); 
} 