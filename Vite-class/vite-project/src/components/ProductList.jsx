import ProductCard from "./ProductCard";

const ProductList=()=>{
    const products=[
        {
            id:1,
            name:"Product 1",
            price:100,
            image:"https://images.unsplash.com/photo-1763991345353-190ade4ee883?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
            id:2,
            name:"Product 2",
            price:200,
            image:"https://images.unsplash.com/photo-1765109834602-e5d71887cb0d?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
            id:3,
            name:"Product 3",       
            price:300,
            image:"https://images.unsplash.com/photo-1765147214613-2ee8853ca50d?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        }
    ]
    return (
        <div className="w-[800px] mx-auto mt-10 mb-10 grid grid-cols-3 gap-4">
                <h1 className="text-3xl col-span-3 mb-4">Product List</h1>
                {products.map((product)=>{
                    return(
                        <ProductCard 
                            key={product.id}
                            name={product.name} 
                            price={product.price}
                            image={product.image} />
                    )
                })}
            </div>
    )
}

export default ProductList;