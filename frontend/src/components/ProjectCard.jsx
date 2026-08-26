import { Link } from 'react-router-dom'
import Tag from './ui/Tag.jsx'

export default function ProjectCard({ project }) {
  return (
    <Link to={`/work/${project.slug}`} viewTransition className="group block">
      <div className="overflow-hidden rounded-leaf border border-paper-edge bg-paper-bright">
        {project.cover_image && (
          <img
            src={project.cover_image}
            alt=""
            className="plate-img h-56 w-full rounded-none border-0 object-cover shadow-none"
          />
        )}
        <div className="p-6">
          <h3 className="font-display text-h4 text-ink group-hover:text-inkblue">
            {project.title}
          </h3>
          {project.summary && <p className="mt-2 text-body text-ink-soft">{project.summary}</p>}
          {project.service_tags?.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {project.service_tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
