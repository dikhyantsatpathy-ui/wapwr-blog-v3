import { Link } from 'react-router-dom'
import { excerptOf, formatDate, readingTime } from '../lib/format.js'
import { Tag } from './Tag.jsx'

export function PostCard({ blog, index }) {
  return (
    <article className="row">
      <span className="row__num">{String(index).padStart(2, '0')}</span>

      <div className="row__body">
        <h3 className="row__title">
          <Link to={`/posts/${blog.id}`}>{blog.title}</Link>
        </h3>

        <p className="row__excerpt">{excerptOf(blog)}</p>

        <p className="meta">
          <span>{blog.author}</span>
          <span className="meta__dot">/</span>
          <span>{formatDate(blog.createdAt)}</span>
          <span className="meta__dot">/</span>
          <span>{readingTime(blog)} min</span>
        </p>
      </div>

      <div className="row__side">
        <Tag>{blog.tags?.[0]}</Tag>
      </div>
    </article>
  )
}
