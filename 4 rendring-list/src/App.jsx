import List from "./List";

export default function App() {
    const fruits = [{ id: 1, name: 'apple', calories: '50' },
    { id: 2, name: 'banana', calories: '105' },
    { id: 3, name: 'orange', calories: '25' },
    { id: 4, name: 'pineapple', calories: '60' },
    { id: 5, name: 'coconut', calories: '115' }];

    const vegetables = [
    { id: 1, name: 'potato', calories: '77' },
    { id: 2, name: 'tomato', calories: '18' },
    { id: 3, name: 'carrot', calories: '41' },
    { id: 4, name: 'broccoli', calories: '34' },
    { id: 5, name: 'spinach', calories: '23' },
]; 
   const listfruits = <List items={fruits} />
   const listvegetables = <List items={vegetables} category='Vegitables'/>
  return (
    <div className='flex'>
     { fruits.length > 0 && listfruits}
      {vegetables.length > 0 && listvegetables}
    </div>
  )
}
