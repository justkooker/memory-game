import { useStore } from '@/store/store'

const GameInfo = () => {
  const steps = useStore((state) => state.steps)
  return (
    <section>
      <div>
        <span>{steps}</span>
      </div>
    </section>
  )
}

export default GameInfo
