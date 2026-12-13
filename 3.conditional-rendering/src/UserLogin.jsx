// here we render login page acording condition
// if the user is loged in then render login component 
// if not then default page 
import Loginpage from "./pages/loginpage"
import Defaltpage from './pages/defaultpage'
export default function UserLogin({username,login}) {
  return (
    <div>
      {login ? <Loginpage name ={username}/> : <Defaltpage/> }
    </div>
  )
}
