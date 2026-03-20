import { Outlet } from "react-router-dom"
import { Sidenav, Topnav } from "./components"
import { useSelector } from "react-redux"

export const App = () => {

    const showSideNav = useSelector((state) => state.nav.showSideNav)
    const showTopNav = useSelector((state) => state.nav.showTopNav)

    return <div className="bg-[#15141b] w-full flex flex-col h-screen text-white">
        {showTopNav && <Topnav />}
        <div className="flex flex-1  overflow-auto   w-full">
            {showSideNav && <Sidenav />}
            <div className="scrollbarwidthnone w-full overflow-y-auto">
                <Outlet />
            </div>
        </div>
    </div>
}