import { Sidenav, Topnav, Header, HorizontalCards, Loader } from "../components"
import useHome from "../hooks/useHome"

const Home = () => {

  const { poster, trending, setCategory } = useHome()

  document.title = 'KODR | HOME';

  return poster ? <div className=' overflow-y-auto w-full h-full text-white'>
    <Header data={poster} />
    <HorizontalCards data={trending} fonts='semibold' title='trending' func={(e) => setCategory(e.target.value)} />
  </div> : <Loader img='/loading_ps.gif' />
}

export default Home;
