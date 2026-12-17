import React from 'react'

export default function List({items =[],category = 'category'}) {
  

    // items.sort((a,b)=>a.name.localeCompare(b.name))  //Alphabetical a-z
    // items.sort((a,b)=>b.name.localeCompare(a.name))  //Reverse Alphabetical z-a
    // items.sort((a,b)=> a.calories-b.calories)    //Numeric order 1-100 assinding Order
    // items.sort((a,b)=> b.calories- a.calories)    //Reverse Numeric order 1-100 Deassinding Order
    
    //how we filterarray
    //for low calories fruits
     const lowcalfruits =items.filter(fruits => fruits.calories < 100) //which have less then 100 calories
    // its a array of object which have low calories

    //for High calories fruits
     const highcalfruits =items.filter(fruits => fruits.calories > 100) // which have above 100 calories
    // its a array of object which have high calories

    const listitems = items.map((fruit, index) => (
        <li key={fruit.id}>{fruit.name}: &nbsp; 
        <b>{fruit.calories}</b>
        </li>
    ))
    
    return (
        <>
        <div className='items-center flex justify-center flex-col p-10 '>
          <h3 className='border bg-amber-200 py-2 px-20  rounded font-extrabold '>{category}</h3>
          <ol className="list-decimal pl-10 w-50 ">
            {listitems}
        </ol>
        </div>
        
        </>
    )
}

