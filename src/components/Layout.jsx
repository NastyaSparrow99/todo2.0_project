import { NavLink, Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__inner">
          <div className="app-logo">TodoApp</div>

          <nav className="app-nav">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? 'app-nav__link app-nav__link--active' : 'app-nav__link'
              }
            >
              Задачи
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? 'app-nav__link app-nav__link--active' : 'app-nav__link'
              }
            >
              Обо мне
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout