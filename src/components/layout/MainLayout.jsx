import "./Layout.css"
import React from "react"
import Header from "./Header"
import { Outlet } from "react-router-dom"
import "./Layout.css"

export default function MainLayout(){
    return (
        <>
            <Header />
            <main className="main-content">
                <Outlet />
            </main>
        </>
    )
}