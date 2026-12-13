// conditional-rendering = allow you to control what gets rendered
//                         in your application  based on  certain conditions 
//                        (show, hide, or change components) 
import UserLogin from "./UserLogin"
export default function App() {
  return (
    <div >
   <UserLogin login={false} username='ayush'/>
   <UserLogin login={true} username='ayush'/>
    </div>
  )
}
