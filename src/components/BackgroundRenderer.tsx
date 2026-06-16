import { useBackground } from '@/hooks/useBackground'

const BackgroundRenderer = () => {
  const { backgroundConfig } = useBackground()

  if (backgroundConfig.type === 'image') {
    return (
      <div className="size-full fixed inset-0">
        <div
          className="size-full flex justify-center align-center"
          style={{
            background: `url(${backgroundConfig.source}) no-repeat center`,
          }}
        >
          <div className="size-full absolute  -z-10"></div>
        </div>
      </div>
    )
  }

  if (backgroundConfig.type === 'video') {
    return (
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover -z-10"
        style={{ backgroundColor: '#020617' }}
      >
        <source src={backgroundConfig.source} type="video/webm" />
      </video>
    )
  }
  return null
}

export default BackgroundRenderer
