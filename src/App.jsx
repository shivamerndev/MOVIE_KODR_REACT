import { Outlet } from "react-router-dom"
import { Sidenav, Topnav } from "./components"
import { useState } from "react"

export const App = () => {
    const [showSideNav, setShowSideNav] = useState(false)

    setTimeout(() => {
        setShowSideNav(true)
    }, 3000);

    return <div className="bg-[#15141b] w-full flex flex-col h-screen text-white">
        {showSideNav && <Topnav />}
        <div className="flex flex-1  overflow-auto   w-full">
            {showSideNav && <Sidenav />}
            <div className="scrollbarwidthnone w-full overflow-y-auto">
                <Outlet />
            </div>
        </div>
    </div>
}