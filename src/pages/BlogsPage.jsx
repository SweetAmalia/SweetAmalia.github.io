import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { blogs } from '../data/blogs';

export default function BlogsPage() {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('date-new');

  const filteredBlogs = useMemo(() => {
    const term = search.toLowerCase();

    return blogs
      .filter(
        (b) =>
          (b.title || '').toLowerCase().includes(term) ||
          (b.inhoud || '').toLowerCase().includes(term)
      )
      .sort((a, b) => {
        if (sortBy === 'date-new') {
          return new Date(b.publicatieDatum) - new Date(a.publicatieDatum);
        }
        if (sortBy === 'date-old') {
          return new Date(a.publicatieDatum) - new Date(b.publicatieDatum);
        }
        if (sortBy === 'title-asc') {
          return (a.title || '').localeCompare(b.title || '');
        }
        if (sortBy === 'title-desc') {
          return (b.title || '').localeCompare(a.title || '');
        }
        return 0;
      });
  }, [search, sortBy]);

  return (
    <section>
      <div className="blog-header">
        <h1>My Blogs</h1>
        <p>Here are some of my latest blog posts.</p>
      </div>

      <div className="project-controls">
        <input
          type="text"
          placeholder="Search blogposts..."
          aria-label="Search blogposts"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          aria-label="Sort blogposts"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="date-new">Date newest</option>
          <option value="date-old">Date oldest</option>
          <option value="title-asc">Title A-Z</option>
          <option value="title-desc">Title Z-A</option>
        </select>
      </div>

      {filteredBlogs.length === 0 && <p>No blogposts found.</p>}

      {filteredBlogs.length > 0 && (
        <section className="blogs">
          {filteredBlogs.map((blog) => {
            const content = blog.inhoud || '';
            return (
              <div key={blog.id} className="card">
                <div className="container">
                  <article>
                    <h2>{blog.title}</h2>
                    <p className="blog-date">
                      Published: {new Date(blog.publicatieDatum).toLocaleDateString()}
                    </p>
                    <p>
                      {content.length > 180 ? `${content.slice(0, 180)}...` : content}
                    </p>

                    <div className="tags">
                      <span>#Portfolio</span>
                      <span>#Blog</span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: '15px',
                        flexWrap: 'wrap',
                        gap: '10px',
                      }}
                    >
                      <Link to={`/blogs/${blog.id}`} className="explore">
                        Read more..
                      </Link>
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </section>
      )}
    </section>
  );
}
