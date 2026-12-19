import { Component, Suspense, lazy, useEffect, useState } from 'react'
import SceneSwitcher from './components/SceneSwitcher'
import StandaloneFrame from './components/StandaloneFrame'

const HerGardenScene = lazy(() => import('./components/HerGardenScene'))
const LoveWordsScene = lazy(() => import('./components/LoveWordsScene'))
const RoseBouquetScene = lazy(() => import('./components/RoseBouquetScene'))

const SCENES = [
  {
    id: 'her-garden',
    label: 'Her Garden',
    description: 'Day-to-night flower garden with fireflies',
    render: () => <HerGardenScene />,
  },
  {
    id: 'love-words-flower',
    label: 'Love Words',
    description: 'Peony rose made of "I love you" in 117 languages (press R to replay)',
    render: () => <LoveWordsScene />,
  },
  {
    id: 'particle-rose-bouquet',
    label: 'Rose Bouquet',
    description: '36 particle roses blooming (Space pause, R replay)',
    render: () => <RoseBouquetScene />,
  },
  {
    id: 'code-sakura',
    label: 'Code Sakura',
    description: '3D cherry-blossom tree growing out of code',
    render: () => <StandaloneFrame src="/standalone/code-sakura/index.html" title="Code Sakura" />,
  },
  {
    id: 'love-heart-td',
    label: 'Love Heart',
    description: 'Particle heart of "I love you" in 117 languages',
    render: () => <StandaloneFrame src="/standalone/love-heart-td/index.html" title="Love Heart" />,
  },
  {
    id: 'one-tree-four-seasons',
    label: 'Four Seasons',
    description: 'One tree living through four seasons',
    render: () => <StandaloneFrame src="/standalone/one-tree-four-seasons/index.html" title="One Tree, Four Seasons" />,
  },
]

function getInitialScene() {
  const param = new URLSearchParams(window.location.search).get('scene')
  return SCENES.some((s) => s.id === param) ? param : SCENES[0].id
}

class SceneErrorBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) {
    return { error }
  }
  render() {
    if (this.state.error) {
      return (
        <div className="scene-fallback">
          <span>Could not load this scene.</span>
        </div>
      )
    }
    return this.props.children
  }
}

export default function App() {
  const [activeId, setActiveId] = useState(getInitialScene)
  const activeScene = SCENES.find((s) => s.id === activeId) || SCENES[0]

  useEffect(() => {
    const url = new URL(window.location.href)
    url.searchParams.set('scene', activeId)
    window.history.replaceState({}, '', url)
  }, [activeId])

  return (
    <main className="app-shell">
      <SceneErrorBoundary key={activeId}>
        <Suspense fallback={<div className="scene-fallback">Loading {activeScene.label}…</div>}>
          {activeScene.render()}
        </Suspense>
      </SceneErrorBoundary>
      <SceneSwitcher scenes={SCENES} activeId={activeId} onSelect={setActiveId} />
    </main>
  )
}
