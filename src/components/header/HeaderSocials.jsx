import React from 'react'
import {BsLinkedin} from 'react-icons/bs'
import {BsGithub} from 'react-icons/bs'
import {BsInstagram} from 'react-icons/bs'
const HeaderSocials = () => {
  return (
    <div className='header__socials'>
        <a href="https://www.linkedin.com/in/harshtamakuwala/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><BsLinkedin/></a>
        <a href="https://github.com/Harsh-0214" aria-label="GitHub" target="_blank" rel="noreferrer"><BsGithub/></a>
        <a href="https://www.instagram.com/harshtamakuwala_/" aria-label="Instagram" target="_blank" rel="noreferrer"><BsInstagram/></a>
    </div>
  )
}

export default HeaderSocials