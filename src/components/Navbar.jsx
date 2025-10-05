import { NavLink } from "react-router-dom"



const Navbar = () => {
    return (
        <div className="absolute flex justify-start items-end px-220 mt-10 gap-10 font-medium ">
            <NavLink
                to="/"
                className={({ isActive }) =>
                    `px-4 py-2 hover:text-orange-600 ${isActive ? "text-orange-600 after:block after:w-2 after:h-2 after:bg-orange-600 after:rounded-full after:mx-auto after:mt-0" : "text-black"
                    }`
                }
            >
                Home
            </NavLink>


            <NavLink
                to="/add"
                className={({ isActive }) =>
                    `px-4 py-2  hover:text-orange-600 ${isActive ? "text-orange-600 after:block after:w-2 after:h-2 after:bg-orange-600 after:rounded-full after:mx-auto after:mt-0" : "text-black"
                    }`
                }
            >Add

            </NavLink>

            <NavLink
                to="/list"
                className={({ isActive }) =>
                    `px-4 py-2  hover:text-orange-600 ${isActive ? "text-orange-600 after:block after:w-2 after:h-2 after:bg-orange-600 after:rounded-full after:mx-auto after:mt-0" : "text-black"
                    }`
                }
            >List

            </NavLink>
            <NavLink
                to="/fav"
                className={({ isActive }) =>
                    `px-4 py-2 hover:text-orange-600 ${isActive ? "text-orange-600 after:block after:w-2 after:h-2 after:bg-orange-600 after:rounded-full after:mx-auto after:mt-0" : "text-black"
                    }`
                }
            >Favroite

            </NavLink>
        </div>

    )
}

export default Navbar