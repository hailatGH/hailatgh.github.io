import { useProfile } from '../hooks/useProfile'
import AboutSection from '../components/sections/About'
import ExperienceSection from '../components/sections/Experience'
import ProjectsSection from '../components/sections/Projects'
import AdditionalWorkSection from '../components/sections/AdditionalWork'
import SkillsSection from '../components/sections/Skills'
import CertificationsSection from '../components/sections/Certifications'

export default function Index() {
  const { data: profile } = useProfile()
  if (!profile) return null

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
          <a href={profile.personal.cv} target="_blank" rel="noopener" className="underline underline-offset-2 decoration-zinc-400 hover:decoration-zinc-800">Download CV (PDF)</a>
        </p>
      </div>
    </>
  )
}
