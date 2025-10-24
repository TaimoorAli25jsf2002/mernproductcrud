import API from "../api/api"; 
export default function ProductTable({ products, refreshProducts }) { 
const deleteProduct = async id => { 
await API.delete(`/${id}`); 
refreshProducts(); 
}; 
return ( 
<table className="w-full border text-left"> 
<thead> 
<tr className="bg-gray-200"> 
<th className="p-2">Name</th> 
<th className="p-2">Price</th> 
<th className="p-2">Category</th> 
<th className="p-2">Actions</th> 
</tr> 
</thead> 
<tbody> 
{products.map(p => ( 
<tr key={p._id} className="border-b"> 
<td className="p-2">{p.name}</td> 
<td className="p-2">{p.price}</td> 
<td className="p-2">{p.category}</td> 
<td className="p-2"> 
<button onClick={() => deleteProduct(p._id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button> 
</td> 
</tr> 
))} 
</tbody> 
</table> 
); 
} 