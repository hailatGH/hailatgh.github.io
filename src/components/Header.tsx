import type { Profile } from '../types/profile'

export default function Header({ profile }: { profile: Profile }) {
  const { personal } = profile
  return (
    <div className="container mt-16">
      <div className="flex gap-4 items-center">
        <div className="grow-0">
          <img
            src={personal.photo}
            alt={`${personal.name}'s picture`}
            width={100}
            height={100}
            className="rounded-full object-cover"
          />
        </div>
        <div className="grow flex flex-col gap-1">
          <h1 className="text-xl font-semibold">{personal.name}</h1>
          <p className="text-sm text-zinc-600">{personal.title}</p>
          <nav className="flex text-xs uppercase">
            <ul className="flex gap-2 list-none m-0 p-0">
              {personal.social.map((s) => (
                <li key={s.label}>
                  <a href={s.url} className="text-zinc-500 hover:text-zinc-800 no-underline">{s.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  )
}
