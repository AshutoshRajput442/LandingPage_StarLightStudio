import React, { useState } from "react";
import MenuIcon from '@mui/icons-material/Menu';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="fixed w-full p-5 flex flex-row justify-between items-center bg-gray-800 text-white z-50 top-0 left-0">
      <div className="text-2xl font-bold">
        <h2>Starlight Studios</h2>
      </div>
      {/* Nav Links & Login/Signup - visible on md and up */}
      <div className="hidden md:flex flex-row gap-4 items-center">
        <ul className="flex flex-row gap-4">
          <li>Movies</li>
          <li>About</li>
          <li>News</li>
          <li>Contact</li>
        </ul>
        <button className="bg-green-400 p-2 rounded ml-4">LogIn/SignUp</button>
      </div>
      {/* Hamburger Icon - visible only on mobile, right aligned */}
      <div className="md:hidden flex items-center ml-auto relative">
        <button onClick={() => setIsOpen(!isOpen)}>
          <MenuIcon style={{ color: "white" }} />
        </button>
        {/* Dropdown menu for mobile */}
        {isOpen && (
          <div className="absolute right-0 top-12 bg-gray-900  text-white shadow-xl ring-black  shadow-black flex flex-col gap-4 px-6 py-4 z-50 min-w-[180px]">
            <ul className="flex flex-col gap-4">
              <li>Movies</li>
              <li>About</li>
              <li>News</li>
              <li>Contact</li>
            </ul>
            <button className="bg-green-400 p-2 rounded mt-2">LogIn/SignUp</button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
















// we use navlink


// import React, { useState } from "react";
// import MenuIcon from '@mui/icons-material/Menu';
// import { NavLink } from "react-router-dom";

// const Navigation = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   return (
//     <nav className="fixed w-full p-5 flex flex-row justify-between items-center bg-gray-800 text-white z-50 top-0 left-0">
//       <div className="text-2xl font-bold">
//         <h2>Starlight Studios</h2>
//       </div>
//       /* Nav Links & Login/Signup - visible on md and up */
//       <div className="hidden md:flex flex-row gap-4 items-center">
//         <ul className="flex flex-row gap-4">
//           <li>
//             <NavLink to="/movies" className={({ isActive }) => isActive ? "active-link" : ""}>
//               Movies
//             </NavLink>
//           </li>
//           <li>
//             <NavLink to="/about" className={({ isActive }) => isActive ? "active-link" : ""}>
//               About
//             </NavLink>
//           </li>
//           <li>
//             <NavLink to="/news" className={({ isActive }) => isActive ? "active-link" : ""}>
//               News
//             </NavLink>
//           </li>
//           <li>
//             <NavLink to="/contact" className={({ isActive }) => isActive ? "active-link" : ""}>
//               Contact
//             </NavLink>
//           </li>
//         </ul>
//         <button className="bg-green-400 p-2 rounded ml-4">LogIn/SignUp</button>
//       </div>
//       {/* Hamburger Icon - visible only on mobile, right aligned */}}
//       <div className="md:hidden flex items-center ml-auto relative">
//         <button onClick={() => setIsOpen(!isOpen)}>
//           <MenuIcon style={{ color: "white" }} />
//         </button>
//         {/* Dropdown menu for mobile */}
//         {isOpen && (
//           <div className="absolute right-0 top-12 bg-gray-900  text-white shadow-xl ring-black  shadow-black flex flex-col gap-4 px-6 py-4 z-50 min-w-[180px]">
//             <ul className="flex flex-col gap-4">
//               <li>Movies</li>
//               <li>About</li>
//               <li>News</li>
//               <li>Contact</li>
//             </ul>
//             <button className="bg-green-400 p-2 rounded mt-2">LogIn/SignUp</button>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navigation;
