import { Outlet } from "react-router-dom";
import Navbar from "../components/navigation/Navbar";

export function MainLayout() {
    return (
        <div className="flex h-dvh flex-col overflow-hidden bg-transparent">
            <Navbar/>
            <main className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-transparent">
                <Outlet/>
            </main>
        </div>
    )
}