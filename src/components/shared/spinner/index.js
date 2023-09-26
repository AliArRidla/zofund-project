import React from 'react'
import { WaveLoader } from 'react-loaders-kit'
import * as styles from './spinner-styles.module.css'

const Spinner = ({ loading }) => {
  const loaderProps = {
    loading,
    size: 100,
    duration: 1,
    color: '#3BC6F4', // #TODO change the color
  }
  return (
    <div className={styles.spinner__container}>
      <WaveLoader {...loaderProps} />
    </div>
  )
}

export default Spinner
