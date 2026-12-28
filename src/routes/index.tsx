import { useProfile } from '../hooks/useProfile'
import AboutSection from '../components/sections/About'
import ExperienceSection from '../components/sections/Experience'
import ProjectsSection from '../components/sections/Projects'
import AdditionalWorkSection from '../components/sections/AdditionalWork'
import SkillsSection from '../components/sections/Skills'
import CertificationsSection from '../components/sections/Certifications'

function cvFileName(name: string) {
  const now = new Date()
  const day = String(now.getDate()).padStart(2, '0')
  const month = now.toLocaleString('en-US', { month: 'short' }).toUpperCase()
  const year = now.getFullYear()
  return `${name.replace(/\s+/g, '-')}-${day}-${month}-${year}.pdf`
}

async function downloadCV(cvUrl: string, filename: string) {
  const res = await fetch(cvUrl)
  const blob = await res.blob()
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export default function Index() {
  const { data: profile } = useProfile()
  if (!profile) return null

  const filename = cvFileName(profile.personal.name)

  return (
    <>
      <AboutSection about={profile.about} />
      <ExperienceSection experience={profile.experience} />
      <ProjectsSection projects={profile.projects} />
      <AdditionalWorkSection items={profile.additionalWork} />
      <SkillsSection skills={profile.skills} />
      <CertificationsSection certifications={profile.certifications} />
      <div className="container flex flex-col gap-4">
        <h2 className="text-xl font-semibold">Resume</h2>
        <p className="text-sm">
          <button
            onClick={() => downloadCV(profile.personal.cv, filename)}
            className="underline underline-offset-2 decoration-zinc-400 hover:decoration-zinc-800 cursor-pointer bg-transparent border-none p-0 font-inherit text-inherit"
          >
            Download CV (PDF)
          </button>
        </p>
      </div>
    </>
  )
}
