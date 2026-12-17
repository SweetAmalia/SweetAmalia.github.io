import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

const getProjectImage = (naam = '') => {
  const lower = naam.toLowerCase();
  if (lower.includes('portfolio')) {
    return { src: '/portfolio.png', alt: 'Homepage of the website portfolio' };
  }
  if (lower.includes('dodge') || lower.includes('valorant')) {
    return { src: '/dodge.png', alt: 'Valorant Dodge Game home screen' };
  }
  return null;
};

export default function ProjectsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const categories = useMemo(() => {
    const set = new Set(projects.map((p) => p.categorie).filter(Boolean));
    return ['all', ...Array.from(set)];
  }, []);

  const filteredProjects = useMemo(() => {
    return projects
      .filter((p) => {
        const matchesCategory = category === 'all' || p.categorie === category;
        const term = search.toLowerCase();
        const matchesSearch =
          (p.naam || '').toLowerCase().includes(term) ||
          (p.omschrijving || '').toLowerCase().includes(term);
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'name-asc') return (a.naam || '').localeCompare(b.naam || '');
        if (sortBy === 'name-desc') return (b.naam || '').localeCompare(a.naam || '');
        if (sortBy === 'year-new') return (b.jaar || 0) - (a.jaar || 0);
        if (sortBy === 'year-old') return (a.jaar || 0) - (b.jaar || 0);
        return 0;
      });
  }, [category, search, sortBy]);

  return (
    <section>
      <div className="project-header">
        <h1>Projects</h1>
        <p>Explore my technical projects and experiments.</p>
      </div>

      <div className="project-controls">
        <input
          type="text"
          placeholder="Search projects..."
          aria-label="Search projects"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          aria-label="Filter projects by category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'all' ? 'All categories' : cat}
            </option>
          ))}
        </select>

        <select
          aria-label="Sort projects"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Default</option>
          <option value="name-asc">Name A-Z</option>
          <option value="name-desc">Name Z-A</option>
          <option value="year-new">Year newest</option>
          <option value="year-old">Year oldest</option>
        </select>
      </div>

      {filteredProjects.length === 0 && <p>No projects found.</p>}

      {filteredProjects.length > 0 && (
        <div className="projects">
          {filteredProjects.map((project) => {
            const img = getProjectImage(project.naam);

            return (
              <article key={project.id} className="card">
                {img && <img src={img.src} alt={img.alt} />}

                <div className="container" style={{ padding: '16px' }}>
                  <p className="project-category">
                    {project.categorie} &bull; {project.jaar} &bull; {project.status}
                  </p>
                  <h2>{project.naam}</h2>
                  <p>{project.omschrijving}</p>
                  <p>
                    <strong>Duration:</strong> {project.duration}
                  </p>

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
                    <Link to={`/projects/${project.id}`} className="explore">
                      View details &rarr;
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
