import React from 'react'
import Header from '../../Componets/Header/Header'
import Services from '../../Componets/Services/Services'
import Catgories from '../../Componets/Catgories/Catgories'
import Productas from '../../Componets/Productas/Productas'
import Project from '../../Common/Projectes/Project'

function Home() {
  return (
    <div className='Home'>
      <Header/>
      <Services/>
      <Catgories/>
      {/* <Project/> */}
      <Productas/>
    </div>
  )
}

export default Home