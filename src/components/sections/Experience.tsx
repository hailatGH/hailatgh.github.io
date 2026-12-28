import type { Experience } from '../../types/profile'

export default function ExperienceSection({ experience }: { experience: Experience[] }) {
  if (!experience?.length) return null
  return (
    <div className="container flex flex-col gap-4">
      <h2 className="text-xl font-semibold">Experience</h2>
      <dl className="flex flex-col gap-8">
        {experience.map((exp) => (
          <div key={exp.role + exp.company} className="grid sm:grid-cols-4 gap-y-1">
            <dt className="col-span-1 text-sm text-zinc-500 pt-0.5">
              <div>{exp.period}</div>
              {exp.duration && <div className="text-xs">{exp.duration}</div>}
            </dt>
            <dd className="col-span-3">
              <h3 className="text-base font-semibold">
                {exp.role} —{' '}
                {exp.companyUrl ? (
                  <a href={exp.companyUrl} target="_blank" rel="noopener" className="underline underline-offset-2 decoration-zinc-400 hover:decoration-zinc-800">{exp.company}</a>
                ) : exp.company}
              </h3>
              <ul className="mt-2 flex flex-col gap-1 text-sm text-zinc-600 list-disc list-inside">
                {exp.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
