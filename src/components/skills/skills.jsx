import React from 'react'
import './skills.css'
import {FaJava} from 'react-icons/fa'
import {
  SiPython, SiJavascript, SiTypescript, SiCplusplus, SiReact, SiNextdotjs,
  SiNodedotjs, SiFastapi, SiDjango, SiSpringboot, SiPostgresql, SiMysql,
  SiDocker, SiKubernetes, SiGooglecloud, SiAmazonaws, SiGithubactions,
  SiJenkins, SiGrafana, SiLinux, SiAnsible, SiCisco, SiGit
} from 'react-icons/si'

const skills = [
  ['Python', SiPython], ['Java', FaJava], ['JavaScript', SiJavascript], ['TypeScript', SiTypescript],
  ['C / C++', SiCplusplus], ['React', SiReact], ['Next.js', SiNextdotjs], ['Node.js', SiNodedotjs],
  ['FastAPI', SiFastapi], ['Django', SiDjango], ['Spring Boot', SiSpringboot], ['PostgreSQL', SiPostgresql],
  ['MySQL', SiMysql], ['Docker', SiDocker], ['Kubernetes', SiKubernetes], ['Google Cloud', SiGooglecloud],
  ['AWS', SiAmazonaws], ['GitHub Actions', SiGithubactions], ['Jenkins', SiJenkins], ['Grafana', SiGrafana],
  ['Linux', SiLinux], ['Ansible', SiAnsible], ['Cisco', SiCisco], ['Git', SiGit],
]

const Skills = () => {
  return (
    <section className="skills" id="skills">

        <h2 className="heading">Skills & <span>Abilities</span></h2>

        <div className="container">
            <ul className="row" id="skillsContainer">
                {skills.map(([name, Icon]) => (
                  <li key={name}><Icon aria-hidden="true"/><small>{name}</small></li>
                ))}
            </ul>
        </div>
    </section>
  )
}

export default Skills
