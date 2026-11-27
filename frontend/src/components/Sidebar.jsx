import { Link, NavLink } from 'react-router-dom'
import { useBlogs } from '../hooks/useBlogs.js'

export function Sidebar() {
  const { data } = useBlogs(20)
  const blogs = data?.data ?? []

  return (
    <aside className="rail">
      <div className="rail__inner">
        <Link to="/" className="brand">
          <span className="brand__mark">DI</span>
          <span className="brand__text">
            Deploy Index
            <small>containers, delivery, production</small>
          </span>
        </Link>

        <nav className="rail__nav" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
            Index
          </NavLink>
          <NavLink to="/write" className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
            Write a post
          </NavLink>
          <a href="#about">About</a>
        </nav>

        <p className="rail__label">In this issue</p>
        <ol className="rail__list">
          {blogs.map((blog, index) => (
            <li key={blog.id}>
              <NavLink
                to={`/posts/${blog.id}`}
                className={({ isActive }) => (isActive ? 'is-active' : undefined)}
              >
                <span className="rail__num">{String(index + 1).padStart(2, '0')}</span>
                <span>{blog.title}</span>
              </NavLink>
            </li>
          ))}
        </ol>

        <p className="rail__foot">CSE 3395 / Assignment 4</p>
      </div>
    </aside>
  )
}
