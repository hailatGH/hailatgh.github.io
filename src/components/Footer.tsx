import type { Profile } from '../types/profile'

export default function Footer({ profile }: { profile: Profile }) {
  const { personal } = profile
  return (
    <div className="container mb-16">
      <div className="flex flex-col gap-4">
        <nav className="flex text-xs uppercase">
          <ul className="flex gap-2 list-none m-0 p-0">
            {personal.social.map((s) => (
              <li key={s.label}>
                <a href={s.url} className="text-zinc-500 hover:text-zinc-800 no-underline">{s.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="leading-5 text-sm text-zinc-500">
          © {personal.name}. {personal.location}.
        </p>
      </div>
    </div>
  )
}
