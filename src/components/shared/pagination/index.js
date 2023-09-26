import React, { useEffect, useState } from 'react'
import ReactPaginate from 'react-paginate'
import './pagination-style.css'

const Paginator = ({
  itemsPerPage,
  onHandleNextPage,
  totalPages,
  items,
  pageSelected,
  pageRangeDisplayed = 7,
}) => {
  // We start with an empty list of items.
  const [pageCount, setPageCount] = useState(0)
  useEffect(() => {
    if (totalPages) {
      setPageCount(totalPages)
    } else {
      setPageCount(Math.ceil(items / itemsPerPage))
    }
  }, [])

  // Invoke when user click to request another page.
  const handlePageClick = (event) => {
    onHandleNextPage(event.selected + 1)
  }

  return (
    <div className="paginator">
      <ReactPaginate
        breakLabel="..."
        nextLabel={<span className="material-symbols-outlined mt-2 scale-75">arrow_forward_ios</span>}
        onPageChange={handlePageClick}
        pageRangeDisplayed={pageRangeDisplayed}
        pageCount={pageCount}
        previousLabel={<span className="material-symbols-outlined mt-2 ml-2 scale-75">arrow_back_ios</span>}
        renderOnZeroPageCount={null}
        marginPagesDisplayed={2}
        pageClassName="page-item"
        pageLinkClassName="page-link"
        previousClassName="page-item"
        previousLinkClassName="page-link"
        nextClassName="page-item"
        nextLinkClassName="page-link"
        breakClassName="page-item"
        breakLinkClassName="page-link"
        containerClassName="pagination"
        activeClassName="active"
        forcePage={pageSelected}
      />
    </div>
  )
}

export default React.memo(Paginator)
