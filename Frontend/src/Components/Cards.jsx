import React from 'react';

function Cards({item}) {
  return (
  <>
  <div className="mt-10 my-3 p-1">
    <div className="card bg-base-100 w-full shadow-xl hover:scale-105 duration-300">

  <figure className="h-56 w-full overflow-hidden">
  <img
    src={item.image}
    alt={item.name}
    className="w-full h-full object-cover"
  />
</figure>

  <div className="card-body">
    <h2 className="card-title">
        {item.name}
      <div className="badge badge-secondary">{item.category}</div>
    </h2>
    <p>{item.title}</p>
    <div className="card-actions justify-between">
      <div className="px-3 py-1 border border-black rounded-full font-medium cursor-pointer">₹{item.price}</div>
      <div className="px-4 py-2 border border-black rounded-full hover:bg-pink-500 hover:text-white transition duration-200 cursor-pointer">Buy Now</div>
    </div>
  </div>
</div>
  </div>
  </>
    
  )
}

export default Cards;
