import type { Certification } from '../../types/profile'

export default function CertificationsSection({ certifications }: { certifications: Certification[] }) {
  if (!certifications?.length) return null
  return (
    <div className="container flex flex-col gap-4">
      <h2 className="text-xl font-semibold">Certifications</h2>
      <ul className="flex flex-col gap-2 list-none text-sm">
        {certifications.map((cert) => (
          <li key={cert.name}>
            <a href={cert.url} target="_blank" rel="noopener" className="underline underline-offset-2 decoration-zinc-400 hover:decoration-zinc-800">{cert.name}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}
