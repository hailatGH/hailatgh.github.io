import type { AdditionalWork } from '../../types/profile'

export default function AdditionalWorkSection({ items }: { items: AdditionalWork[] }) {
  if (!items?.length) return null
  return (
    <div className="container flex flex-col gap-4">
      <h2 className="text-xl font-semibold">Client Deployments</h2>
      <ul className="flex flex-col gap-3 list-none">
        {items.map((item) => (
          <li key={item.name} className="text-sm">
            {item.url ? (
              <a href={item.url} target="_blank" rel="noopener" className="font-semibold underline underline-offset-2 decoration-zinc-400 hover:decoration-zinc-800">
                {item.name}
              </a>
            ) : (
              <span className="font-semibold">{item.name}</span>
            )}
            {' — '}
            <span className="text-zinc-600">{item.description}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
