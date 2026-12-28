import type { About } from '../../types/profile'

export default function AboutSection({ about }: { about: About }) {
  return (
    <div className="container content">
      <h2>{about.greeting}</h2>
      {about.paragraphs.map((p, i) => (
        <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
      ))}
    </div>
  )
}
