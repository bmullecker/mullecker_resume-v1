import Header from './Header';
import Skills from './Skills';
import Experience from './Experience';
import Education from './Education';
import { resumeData } from '../data';

/** The finished resume, with nothing to edit. The PDF lives in /public. */
export default function ResumeView() {
  return (
    <div className="app-container resume-view">
      <nav className="view-bar" aria-label="Resume">
        <a href="https://mullecker.com">← Back to portfolio</a>
        <a className="view-download" href="/William_Mullecker_Resume.pdf" download>Download PDF</a>
      </nav>
      <div id="resume-content" className="resume-wrapper">
        <Header personalInfo={resumeData.personalInfo} />
        <main>
          <Skills categories={resumeData.skills} />
          <Experience experience={resumeData.experience} />
          <Education education={resumeData.education} />
        </main>
      </div>
    </div>
  );
}
