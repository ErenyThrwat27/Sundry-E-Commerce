import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-[#dfd6c9]" style={{ backgroundColor: '#fdf8f0' }}>
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* الجزء الأيسر - Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 ml-6">
              <div 
                className="w-8 h-8 flex items-center justify-center rounded-lg font-[18px] text-white text-xl"
                style={{ backgroundColor: '#ee792e' }}
              >
                S
              </div>
              <span className="text-xl font-medium" style={{ color: '#221812' }}>
                  Sundry
              </span>
            </Link>
          </div>

          {/* الجزء الأوسط - Navigation Links */}
          <div className="flex space-x-8">
            <NavLink 
              to="/home" 
              className={({ isActive }) => 
                `font-medium transition-colors ${
                  isActive 
                    ? 'text-orange-500 border-orange-500' 
                    : 'text-gray-700 hover:text-orange-500'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink 
              to="/products" 
              className={({ isActive }) => 
                `font-medium transition-colors ${
                  isActive 
                    ? 'text-orange-500 border-orange-500' 
                    : 'text-gray-700 hover:text-orange-500'
                }`
              }
            >
              Products
            </NavLink>
            <NavLink 
              to="/contact" 
              className={({ isActive }) => 
                `font-medium transition-colors ${
                  isActive 
                    ? 'text-orange-500 border-orange-500' 
                    : 'text-gray-700 hover:text-orange-500'
                }`
              }
            >
              Contact
            </NavLink>
          </div>

          {/* الجزء الأيمن */}
          <div className="flex items-center space-x-4">
            
            <Link 
              to="/login"
              className="flex items-center space-x-2 px-4 py-2 font-medium transition-colors rounded-md"
              style={{ color: '#221812' }}
              onMouseEnter={(e) => e.target.style.color = '#ee792e'}
              onMouseLeave={(e) => e.target.style.color = '#221812'}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <span>Sign in</span>
            </Link>
            
            {/* أيقونة Cart */}
            <button className="text-gray-700 hover:text-orange-500 transition-colors relative">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shopping-cart h-5 w-5" aria-hidden="true">
                <circle cx="8" cy="21" r="1"></circle>
                <circle cx="19" cy="21" r="1"></circle>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
              </svg>
              <span className="absolute -top-4 -right-3 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;