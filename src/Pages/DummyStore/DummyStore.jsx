import React, { useContext } from 'react'
import Project from '../../Common/Projectes/Project'
import { displayContexet } from '../../contexet/DisplayContexet'
import LotyHendeler from '../../Common/LotiyHendelar/lotyHendeler'
import MyLoader from '../../assets/skelton/ProductScelton'



function DummyStore() {
 const {dummyStor,isLodingDummy,errorDummyStor} = useContext(displayContexet)
  // console.log(errorMainStor)

  return (
    <div className="products container pb-5 my-5">
      <div className="text-center w-100">
        <b className="fs-1" style={{ color: 'var(--main-color)' }}>Dummy Store</b>
      </div>
      <div className="row g-3 my-4 container">
        {
          isLodingDummy ? 
          <MyLoader/>
          :
           errorDummyStor ?
           <LotyHendeler  status='apierr' />
           :

          dummyStor && dummyStor.length > 0 ? (
            dummyStor.map((item) => (
              <Project key={item.id} item={item} />
            ))
          ) : (
            <p>No products found.</p>
          )
        }
      </div>
    </div>
  )
}

export default DummyStore