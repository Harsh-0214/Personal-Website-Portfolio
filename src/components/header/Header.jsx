import React from 'react'
import './header.css'
import CTA from './CTA'
import HeaderSocials from './HeaderSocials'
import Me from '../../assets/harsh.jpg'

const header = () => {
  return (
    <header id="home">


      <div className="container header__container">
        <h5>Hello I'm</h5>
        <h1>Harsh Tamakuwala</h1>
        <h5 className="text-light">Software Engineer | Python Backend, Cloud & Automation</h5>
        <CTA/>
        <HeaderSocials/>

        <div className="me">
          <img src={Me} alt="Harsh Tamakuwala"/>
        </div>

        <a href='#contact' className='scroll__down'>Scroll Down</a>


      </div>
    </header>
  )
}

export default header