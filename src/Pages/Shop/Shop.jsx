import React, { useContext, useEffect, useState } from 'react';
import Project from '../../Common/Projectes/Project';
import { displayContexet } from '../../contexet/DisplayContexet';
import LotyHendeler from '../../Common/LotiyHendelar/lotyHendeler';
import MyLoader from '../../assets/skelton/ProductScelton';
import ReactPaginate from 'react-paginate';
import { GrPrevious } from "react-icons/gr";
import { MdNavigateNext } from "react-icons/md";

function Shop() {
  const { alldata, isLodingAllData, errorAllData } = useContext(displayContexet);

  const [slicedArray, setslicedArray] = useState([]);
  const productsPrePage = 8;

  const handlePagination = (currentPage) => {
    let lastIndex = currentPage * productsPrePage;
    let firstIndex = lastIndex - productsPrePage;
    setslicedArray(alldata.slice(firstIndex, lastIndex));
  };

  useEffect(() => {
    handlePagination(1);
  }, [alldata]);

  const handleChangePage = (data) => {
    let selectedPage = data.selected + 1;
    handlePagination(selectedPage);
  };

  return (
    <div className="products container pb-5 my-5">
      <div className="text-center w-100">
        <b className="fs-1" style={{ color: 'var(--main-color)' }}>All Data</b>
      </div>

      <div className="row g-3 my-4 container">
        {
          isLodingAllData ? (
            <MyLoader />
          ) : errorAllData ? (
            <LotyHendeler status='apierr' />
          ) : slicedArray && slicedArray.length > 0 ? (
            slicedArray.map((item) => (
              <Project key={item.id} item={item} />
            ))
          ) : (
            <p>No products found.</p>
          )
        }
      </div>

      <div className="my-5 mx-auto" style={{ width: 'max-content' }}>
        <ReactPaginate
          onPageChange={handleChangePage}
          previousLabel={<GrPrevious />}
          nextLabel={<MdNavigateNext />}
          pageCount={Math.ceil(alldata.length / productsPrePage)}
          breakLabel='---'
          activeClassName='activ'
          containerClassName='pagination'
          pageClassName='page-item'
          pageLinkClassName='page-link'
          previousClassName='page-item'
          previousLinkClassName='page-link'
          nextClassName='page-item'
          nextLinkClassName='page-link'
          breakClassName='page-item'
          breakLinkClassName='page-link'
        />
      </div>
    </div>
  );
}

export default Shop;
