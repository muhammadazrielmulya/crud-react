import { Link, useLocation } from "react-router-dom";
 import { FaHome, FaRegUser } from "react-icons/fa";

export default function Sidebar() {
     const location = useLocation();

  return (

     <div className="h-screen w-64 bg-gray-50 border-r border-gray-100 fixed left-0 top-0">
         <div className="flex items-center space-x-2 p-4">
        <img src="/ibank-logo.png" alt="Logo" className="h-10 mx-4" />
      </div>

      <ul className="mx-4">
        <li>
          <Link
            to="/"
            className={`flex items-center gap-3 p-4 mx-2 rounded-lg ${location.pathname === "/"
                ? "bg-red-400 text-white font-semibold"
                : "text-gray-700 hover:bg-gray-100 "
            }`}
          >
           <FaHome /> 
           <span>Home</span> 
          </Link>
        </li>


        <li>
          <Link
            to="/user"
            className={`flex items-center gap-3 p-4 mx-2 rounded-lg ${location.pathname === "/user"
                ? "bg-red-400 text-white font-semibold"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <FaRegUser />
            <span>User</span>
          </Link>
        </li>

        </ul>
        
    </div>
    
  );
}
