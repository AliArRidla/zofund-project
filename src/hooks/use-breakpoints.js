/* eslint-disable no-empty */
import React, {
  createContext,
  useState,
  useContext,
  useEffect,
} from 'react'

const BreakPointContext = createContext('')

const BreakPointProvider = (props) => {
  const [breakpoint, setBreakpoint] = useState(1200)
  const resize = () => {
    if (typeof window !== 'undefined') {
      setBreakpoint(window.innerWidth)
    }
  }

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', resize)

      return () => {
        window.removeEventListener('resize', resize)
      }
    }
  }, [])

  useEffect(() => {
    resize()
  }, [])

  const values = {
    breakpoint,
  }

  return (
    <BreakPointContext.Provider value={values} displayName="Breakpoint Context">
      {props.children}
    </BreakPointContext.Provider>
  )
}

const useBreakpoint = () => {
  const context = useContext(BreakPointContext)

  if (!context) { throw new Error('useBreakpoint must be used within an BreakPointProvider') }

  return context
}

export { BreakPointProvider, useBreakpoint }
