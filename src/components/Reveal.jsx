import { useEffect, useRef, useState } from 'react'

// Fades its content in the first time it is scrolled into view
function Reveal({ className, children }) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -15% 0px' },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`${className} reveal${isVisible ? ' is-visible' : ''}`}>
      {children}
    </div>
  )
}

export default Reveal
