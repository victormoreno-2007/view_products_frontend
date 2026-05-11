import { Outlet } from "react-router-dom";
import Navbar from "../components/navigation/Navbar";

export function MainLayout() {
    return (
        <div className="min-h-screen bg-[#07071A] text-[#111827]">
            <Navbar/>
            <main className="min-h-[calc(100vh-80px)]">
                <Outlet/>
            </main>
        </div>
    )
}