import { Link } from 'react-router-dom'
import { useBlogs } from '../hooks/useBlogs.js'
import { EmptyState, ErrorPanel, Loading } from '../components/States.jsx'
import { FeaturedPost } from '../components/FeaturedPost.jsx'
import { PostCard } from '../components/PostCard.jsx'

export function HomePage() {
  const { data, isPending, isError, error, refetch, isFetching } = useBlogs(20)
  const blogs = data?.data ?? []
  const [featured, ...rest] = blogs

  return (
    <>
      {isPending ? <Loading /> : null}

      {isError ? (
        <ErrorPanel message={error?.message || 'Unknown error'} onRetry={refetch} />
      ) : null}

      {!isPending && !isError && blogs.length === 0 ? <EmptyState /> : null}

      {featured ? <FeaturedPost blog={featured} /> : null}

      {rest.length > 0 ? (
        <section className="feed" aria-labelledby="feed-title">
          <div className="feed__head">
            <h2 id="feed-title">Index</h2>
            <p>{isFetching ? 'syncing' : `${blogs.length} entries`}</p>
          </div>

          {rest.map((blog, index) => (
            <PostCard key={blog.id} blog={blog} index={index + 2} />
          ))}

          <p className="feed__more">
            <Link className="link-arrow" to="/write">
              Add an entry
            </Link>
          </p>
        </section>
      ) : null}
    </>
  )
}
