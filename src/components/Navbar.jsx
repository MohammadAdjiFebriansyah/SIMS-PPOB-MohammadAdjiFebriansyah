import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/Logo.png'

function Navbar() {

  const location = useLocation()

  const menus = [
    {
      name: 'Top Up',
      path: '/topup',
    },
    {
      name: 'Transaction',
      path: '/transaction',
    },
    {
      name: 'Account',
      path: '/account',
    },
  ]

  return (
    <div className="bg-white border-b">

      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        <Link
          to="/"
          className="flex items-center gap-3"
        >

          <img
            src={logo}
            alt="logo"
            className="w-10 h-10 object-contain"
          />

          <h1 className="text-xl font-bold text-gray-800">
            SIMS PPOB
          </h1>

        </Link>

        <div className="flex gap-6">

          {menus.map((menu) => (
            <Link
              key={menu.path}
              to={menu.path}
              className={`font-bold ${
                location.pathname === menu.path
                  ? 'text-red-500'
                  : 'text-gray-600'
              }`}
            >
              {menu.name}
            </Link>
          ))}

        </div>

      </div>

    </div>
  )
}

export default Navbar