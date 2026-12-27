import data from './CLothing_scarped_Data(1).json'

function ProductList() {
  return (
    <div className='w-full px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 '>
      {data.map((item) => (
       <div key={item.product_id}>
      <img className='w-full h-48 object-cover rounded-2xl' src={item.image_url} alt={item["Business Name"]} />  
            
        <p> {item.product_name}</p>
        <p>{item["Price per product"]}/unit</p>
        
        <p>Material:{item.material}</p>
        <p>Rating: {item.Rating}</p>
        <p>MOQ: {item["MOQ (Minimum Order Quantity)"]}</p>
        <p>Customization: {item.Customize}</p>

        <h3>{item["Business Name"]}</h3>
        <button className='cursor-pointer'> Enquiry</button> <button className='cursor-pointer'>call</button>

    </div>
))}

    </div>
  )
}

export default ProductList  