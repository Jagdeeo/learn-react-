//click event = An interaction when a user click on a specific element.
//              we can respond to click by passing
//              a callback to the onclick event handler. 

import ButtonV2 from "./Pages/ButtonsV2";
import ButtonV1 from "./Pages/ButtonV1";
import Profilepicture from "./Pages/Profilepicture";
import ButtonV3 from "./Pages/ButtonV3";
import ButtonV4 from "./Pages/ButtonV4";

export default function App() {
  const btnStyl = 'rounded border bg-amber-300 p-4 h-10 flex justify-center items-center font-extrabold'
  return (
    <div className='flex gap-5 flex-col items-center ' >

      <ButtonV1 styl={btnStyl} />

      <ButtonV2 styl={btnStyl} />

      <ButtonV3 styl={btnStyl}/>

      <ButtonV4 styl={btnStyl}/>

      <Profilepicture />
    
    </div>
  )
}
