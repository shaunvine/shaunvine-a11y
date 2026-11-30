import React from "react"

const Skills = () => {
  return (
    <section className="skills-hero" aria-labelledby="skills-heading">
      <div className="section-header section-header--center">
        <h2 id="skills-heading" className="section-title">
          Skills and tools
        </h2>
      </div>
      <div className="skills-container">
        <div className="skills-col">
          <h3>Accessibility QA</h3>
          <ul>
            <li>NVDA</li>
            <li>Axe</li>
            <li>Lighthouse</li>
            <li>BrowserStack</li>
            <li>Jira</li>
          </ul>
        </div>
        <div className="skills-col">
          <h3>Design</h3>
          <ul>
            <li>Figma</li>
            <li>Adobe Photoshop</li>
            <li>Adobe Illustrator</li>
            <li>Adobe Express</li>
            <li>Adobe Premiere Pro</li>
            <li>Adobe InDesign</li>
          </ul>
        </div>
        <div className="skills-col">
          <h3>CMS</h3>
          <ul>
            <li>Contentful</li>
            <li>Optimizely</li>
            <li>Airtable</li>
            <li>WordPress</li>
            <li>Squarespace</li>
          </ul>
        </div>
        <div className="skills-col">
          <h3>Front-end</h3>
          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>React</li>
            <li>VS Code</li>
            <li>GitHub</li>
            <li>Netlify</li>
          </ul>
        </div>
        <div className="skills-col">
          <h3>AI</h3>
          <ul>
            <li>Claude and Claude Code</li>
            <li>AI-assisted development</li>
            <li>Prompt writing and AI workflows</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Skills
