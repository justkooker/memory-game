import MenuLink from '@/components/MenuLink'

const MainPage = () => {
  return (
    <section className="fixed inset-0 w-screen h-screen">
      <ul className="flex flex-col gap-1 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mx-auto main-menu grid place-items-center text-slate-200 text-lg  bg-transparent">
        <li className="gradient-text">
          <a className="block" href="#">
            Resume Game
          </a>
        </li>
        <li className="gradient-text">
          <MenuLink to="/game">New Game</MenuLink>
        </li>
        <li className="gradient-text">
          <a className="block" href="#">
            Records
          </a>
        </li>
        <li className="gradient-text">
          <a className="block" href="#">
            Resume game
          </a>
        </li>
        <li className="gradient-text">
          <a className="block" href="#">
            Quit
          </a>
        </li>
      </ul>
    </section>
  )
}

export default MainPage
