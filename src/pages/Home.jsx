import { Sidenav, Topnav, Header, HorizontalCards, Loader } from "../components"
import useHome from "../hooks/useHome"

const Home = () => {

  const { poster, trendingData, isLoading } = useHome()

  document.title = 'KODR | HOME';
  return isLoading ? <Loader img='/loading_ps.gif' /> : <div className=' overflow-y-auto w-full h-full text-white'>
    <Header data={poster} />
    <HorizontalCards data={trendingData} title='trending' />
  </div>
}

export default Home;
