const ProductCard=(props)=>{
    const {name,price,image}=props
    return(
        <>
            <div className="p-4 flex flex-col justify-center items-center rounded-md shadow-lg shadow-gray-400">
                <img src={image} alt={name} className="w-[200px] h-[200px] rounded-md shadow-lg shadow-gray-400 object-cover mb-4"/>
                <h2 className="text-xl font-bold mb-2">{name}</h2>
                <p className="text-lg text-green-600 font-semibold">Rs.{price}</p>
            </div>
        </>
    )
}

export default ProductCard;