import { Outlet } from "react-router-dom";
import Navbar from "../components/navigation/Navbar";

export function MainLayout() {
    return (
        <div className="min-h-dvh overflow-x-hidden bg-transparent">
            <Navbar/>
            <main className="min-h-[calc(100dvh-76px)] bg-transparent">
                <Outlet/>
            </main>
        </div>
    )
}