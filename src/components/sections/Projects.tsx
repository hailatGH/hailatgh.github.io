import type { Project } from '../../types/profile'

export default function ProjectsSection({ projects }: { projects: Project[] }) {
  if (!projects?.length) return null
  return (
    <div className="container flex flex-col gap-4">
      <h2 className="text-xl font-semibold">Featured Projects</h2>
      <ul className="flex flex-col gap-6 list-none">
        {projects.map((project) => (
          <li key={project.name} className="group">
            {project.url ? (
              <a href={project.url} target="_blank" rel="noopener" className="group-hover:no-underline no-underline">
                <h3 className="inline mr-1 font-semibold text-base group-hover:underline underline-offset-2">{project.name}</h3>
                <p className="inline text-sm text-zinc-600">{project.description}</p>
              </a>
            ) : (
              <>
                <h3 className="inline mr-1 font-semibold text-base">{project.name}</h3>
                <p className="inline text-sm text-zinc-600">{project.description}</p>
              </>
            )}
            <div className="mt-2 flex flex-wrap gap-1">
              {project.tags.map((tag) => (
                <span key={tag} className="text-xs px-2 py-0.5 bg-zinc-100 text-zinc-600 rounded">{tag}</span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
