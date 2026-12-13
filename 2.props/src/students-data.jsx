
import img from './assets/Minimal Go Clip Logo.png'

export default function cart(props) { // here you must receve props as parameters in our function
    const {name,age,Student} = props // you can destructure props its an objects 
    return (
        <div className='p-10'>
            <div className='w-50  rounded p-1 gap-3 bg-gray-400'>
               
                <div className='h-full w-full flex flex-col  justify-between p-5 font-extrabold bg-white'>
                  <p>Name: {name}</p>
                  <p>age: {age}</p>
                  <p>IsStudent: {Student?'Yes':'NO'}</p>
                </div>
              
            </div>
        </div>
    )
}

 
