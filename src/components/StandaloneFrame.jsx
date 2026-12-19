export default function StandaloneFrame({ src, title }) {
  return (
    <iframe
      className="standalone-frame"
      src={src}
      title={title}
      allow="fullscreen"
    />
  )
}
