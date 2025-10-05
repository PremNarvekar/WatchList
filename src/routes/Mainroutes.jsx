import { Routes, Route } from "react-router-dom"
import Add from "../pages/Add"
import Fav from "../pages/fav"
import Home from "../pages/Home"
import List from "../pages/LIst"


const Mainroutes = () => {
    return (

        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<Add />} />
            <Route path="/fav" element={<Fav />} />
            <Route path="/list" element={<List />} />


        </Routes>

    )
}

export default Mainroutes