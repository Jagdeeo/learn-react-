// props = read-only properties that are shared between components
//         A parent component can send  data to child component
//         in key and value pairs <Cart key='value'/> 
import Cart from './students-data'
export default function App() {
  return (
    <div className='flex flex-wrap '>
     
    <Cart name='harman' age={21} Student={true}/> 
    <Cart name='james' age={30} Student={false} />  
    <Cart name='rohit' age={20} Student={true}/> 
    <Cart name='pintu' age={18} Student={false}/> 
    <Cart name='raul' age={13} Student={false}/> 
    <Cart/>
    </div>
  )
}
