import Navbar from "../component/navbar"
import Home from "./home"


function Main(){
    return(<>
       <div className="grid grid-cols-[16%_1fr_16%] min-h-screen">
        <div className="border flex left-0 justify-between">
          
          <Navbar />
        </div>

        <div className="border"><Home /></div>

        <div className="border"></div>
      </div></>)
}
export default Main