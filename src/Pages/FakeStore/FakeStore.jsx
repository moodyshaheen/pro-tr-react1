import React, { useContext } from 'react'
import Project from '../../Common/Projectes/Project'
import { displayContexet } from '../../contexet/DisplayContexet'
import LotyHendeler from '../../Common/LotiyHendelar/lotyHendeler'
import MyLoader from '../../assets/skelton/ProductScelton'

function FakeStore() {
 const {fakeStor,isLodingFake,errorFakeStor} = useContext(displayContexet)
  // console.log(errorMainStor)

  return (
    <div className="products container pb-5 my-5">
      <div className="text-center w-100">
        <b className="fs-1" style={{ color: 'var(--main-color)' }}> Fake Store </b>
      </div>
      <div className="row g-3 my-4 container">
        {
          isLodingFake ? 
          <MyLoader/>
          :
           errorFakeStor ?
           <LotyHendeler  status='apierr' />
           :

          fakeStor && fakeStor.length > 0 ? (
            fakeStor.map((item) => (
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

export default FakeStore