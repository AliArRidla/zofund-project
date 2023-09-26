import React from 'react'

const ButtonWidthICons = ({ onClickHandler, iconName }) => (
  <button
    onClick={onClickHandler}
  >
    <span className="flex material-symbols-outlined items-center">{iconName}</span>
  </button>
)

export default ButtonWidthICons
