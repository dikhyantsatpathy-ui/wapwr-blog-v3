import { Link } from 'react-router-dom'
import { excerptOf, formatDate, readingTime } from '../lib/format.js'
import { Tag } from './Tag.jsx'

export function FeaturedPost({ blog }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__body">
        <p className="kicker">Latest entry</p>

        <h1 className="hero__title" id="hero-title">
          <Link to={`/posts/${blog.id}`}>{blog.title}</Link>
        </h1>

        <p className="hero__excerpt">{excerptOf(blog, 220)}</p>

        <p className="meta">
          <span>{blog.author}</span>
          <span className="meta__dot">/</span>
          <span>{formatDate(blog.createdAt)}</span>
          <span className="meta__dot">/</span>
          <span>{readingTime(blog)} min read</span>
        </p>

        <div className="hero__foot">
          <Link className="btn" to={`/posts/${blog.id}`}>
            Read the entry
          </Link>
          {blog.tags?.[0] ? <Tag>{blog.tags[0]}</Tag> : null}
        </div>
      </div>

      <div className="hero__media">
        {blog.coverImage ? (
          <img src={blog.coverImage} alt="" />
        ) : (
          <div className="hero__placeholder" aria-hidden="true">
            <span>{blog.tags?.[0] || 'Unfiled'}</span>
          </div>
        )}
      </div>
    </section>
  )
}
