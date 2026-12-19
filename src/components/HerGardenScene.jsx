import { useEffect } from 'react'
import HerGardenApp from '../scenes/her-garden/App'
import { useValley } from '../scenes/her-garden/store'
import { setAmbience } from '../scenes/her-garden/audio/ambience'
import '../scenes/her-garden/styles.css'

export default function HerGardenScene() {
  useEffect(() => {
    return () => {
      setAmbience(false)
      useValley.setState({ sound: false, focus: null })
    }
  }, [])

  return (
    <div className="scene-her-garden">
      <HerGardenApp />
    </div>
  )
}
