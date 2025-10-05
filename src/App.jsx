import Navbar from "./components/Navbar"


import Mainroutes from "./routes/Mainroutes"

const App = () => {
  return (
    <div className="h-screen w-screen flex ">

      <Navbar />
      <Mainroutes />
      
    </div>
  )
}

export default App