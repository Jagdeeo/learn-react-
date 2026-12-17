import img from '../assets/Minimal Go Clip Logo.png'
// use onlick on image 
export default function Profilepicture() {
    
      const handelClick = e =>{
        console.log('Picture is clicked...',e)
        e.target.style.display ='none'
      } 
  return (
    <div className='h-40 w-40  flex justify-center items-center flex-col '>
     <img className='rounded-2xl border w-2/4 rounded'onClick={ e =>handelClick(e)} src={img} alt="" />
     <b className='hover:text-blue-600 text-nowrap ' >Click logo to hide </b>
    </div>
  )
}
