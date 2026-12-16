import React from 'react'

export default function List() {
    const fruits = [{ id: 1, name: 'apple', calories: '50' },
    { id: 2, name: 'banana', calories: '105' },
    { id: 3, name: 'orange', calories: '25' },
    { id: 4, name: 'pineapple', calories: '60' },
    { id: 5, name: 'coconut', calories: '115' }];

    // fruits.sort((a,b)=>a.name.localeCompare(b.name))  //Alphabetical a-z
    // fruits.sort((a,b)=>b.name.localeCompare(a.name))  //Reverse Alphabetical z-a
    // fruits.sort((a,b)=> a.calories-b.calories)    //Numeric order 1-100 assinding Order
    // fruits.sort((a,b)=> b.calories- a.calories)    //Reverse Numeric order 1-100 Deassinding Order
    
    //how we filterarray
    //for low calories fruits
     const lowcalfruits =fruits.filter(fruits => fruits.calories < 100) //which have less then 100 calories
    
    //for High calories fruits
     const highcalfruits =fruits.filter(fruits => fruits.calories > 100) // which have above 100 calories
    

    const fruitlist = fruits.map((fruit, index) => (
        <li key={fruit.id}>{fruit.name}: &nbsp;{fruit.calories}</li>
    ))
    return (
        <>
        <ol className="list-decimal pl-10">
            {fruitlist}
        </ol>
        
        </>
    )
}