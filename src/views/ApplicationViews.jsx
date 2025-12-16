import { Outlet, Route, Routes } from "react-router-dom"
import { FilamentList } from "../components/filaments/FilamentList"
import { FilamentForm } from "../components/filaments/FilamentForm"
import { NavBar } from "../components/nav/NavBar"

export const ApplicationViews = () => {
    return (
        <Routes>
            <Route path="/" element={
                <>
                    <NavBar />
                    <Outlet />
                </>
            }>
                {/* Home Page */}
                <Route index element={<FilamentList />} />
                
                {/* Create Page */}
                <Route path="filaments/create" element={<FilamentForm />} />
                
                {/* EDIT PAGE - Linking to FilamentForm */}
                <Route path="filaments/:filamentId/edit" element={<FilamentForm />} />
                
            </Route>
        </Routes>
    )
}