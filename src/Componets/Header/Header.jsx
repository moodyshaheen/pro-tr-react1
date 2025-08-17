import './Header.css'
import { Swiper , SwiperSlide} from 'swiper/react'
import { Autoplay , EffectFlip , EffectCreative , Pagination} from 'swiper/modules'
import { useContext } from 'react'
import { displayContexet } from '../../contexet/DisplayContexet'



function Header() {
    const {catagory , ChangeCatgory} = useContext(displayContexet)

  return (
    <div className='Header container my-4'> 
      <div className="row g-3">
        <div className="col-md-7">
          <Swiper
          slidesPerView={1}
          spaceBetween={2}
          modules={[Autoplay , EffectFlip ,EffectCreative ,Pagination]}
          effect='flip'
          pagination = {{
            clickable:true
          }}
          autoplay={{
           
            delay:1500,
            pauseOnMouseEnter:true
          }}
             creativeEffect={{
          prev: {
            shadow: true,
            translate: [0, 0, -400],
          },
          next: {
            translate: ['100%', 0, 0],
          },
        }}
          loop={true}

           className='sliderr'>
            <SwiperSlide>
             <div className='men flex'>
              <div className='data flex-col gap-2'>
                <b className='fs-5'> { catagory } Fashon </b>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis numquam rem quam earum illo necessitatibus dolorem praesentium ut nisi modi at porro expedita veniam magnam accusantium, id dolorum? Vel, culpa.
                </p>
                <button className='btn btn-primary' onClick={()=>ChangeCatgory('Men')} > Shop Now </button>
              </div>

            </div>  
            </SwiperSlide>
            <SwiperSlide>
               <div className='woman flex'>
              <div className='data flex-col gap-2'>
                <b className='fs-5'> {catagory} Fashon </b>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis numquam rem quam earum illo necessitatibus dolorem praesentium ut nisi modi at porro expedita veniam magnam accusantium, id dolorum? Vel, culpa.
                </p>
                <button className='btn btn-primary' onClick={()=>ChangeCatgory('Woman')} > Shop Now </button>
              </div>

            </div>
            </SwiperSlide>
            <SwiperSlide>
                 <div className='kids flex'>
              <div className='data flex-col gap-2'>
                <b className='fs-5'> {catagory} Fashon </b>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis numquam rem quam earum illo necessitatibus dolorem praesentium ut nisi modi at porro expedita veniam magnam accusantium, id dolorum? Vel, culpa.
                </p>
                <button className='btn btn-primary' onClick={()=>ChangeCatgory('kids')}> Shop Now </button>
              </div>

            </div> 
            </SwiperSlide>
          </Swiper>
        </div>
        <div className="col-md-4">
          <div className="offers d-flex flex-column">
            <div className="offer-1 flex-col">
              <span> Save 20% </span>
              <p> Special Offer  </p>
              <button className='btn btn-primary'> Shop Now </button>
            </div>
              <div className="offer-2 flex-col">
              <span> Save 20% </span>
              <p> Special Offer  </p>
              <button className='btn btn-primary'> Shop Now </button>
            </div>
          </div>
        </div>

      </div>
        
    </div>
  )
}

export default Header