import { useState } from 'react'

export default function SceneSwitcher({ scenes, activeId, onSelect }) {
  const [open, setOpen] = useState(true)

  return (
    <div className="scene-switcher" role="region" aria-label="Animation switcher">
      {open ? (
        <div className="switcher-bar">
          <div className="switcher-pills">
            {scenes.map((scene) => (
              <button
                key={scene.id}
                type="button"
                className={`switcher-pill ${scene.id === activeId ? 'active' : ''}`}
                onClick={() => onSelect(scene.id)}
                title={scene.description}
              >
                {scene.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="switcher-toggle"
            onClick={() => setOpen(false)}
            aria-label="Hide menu"
            title="Hide menu"
          >
            ×
          </button>
        </div>
      ) : (
        <button
          type="button"
          className="switcher-reopen"
          onClick={() => setOpen(true)}
          aria-label="Show scenes menu"
          title="Scenes"
        >
          Scenes
        </button>
      )}
    </div>
  )
}
