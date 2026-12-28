export default function SkillsSection({ skills }: { skills: Record<string, string> }) {
  return (
    <div className="container flex flex-col gap-4">
      <h2 className="text-xl font-semibold">Core Skills</h2>
      <ul className="flex flex-col gap-2 list-none text-sm">
        {Object.entries(skills).map(([category, items]) => (
          <li key={category}>
            <span className="font-semibold">{category}:</span>{' '}
            <span className="text-zinc-600">{items}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
