import React from "react";
import Navbar from "./components/Navbar";
import { Outlet } from "react-router-dom";
import { isConfigured } from "./supabaseClient";

function Layout(){
    return (
        <>
        <Navbar/>
        {!isConfigured && (
            <div className="config_warning">
                Database not connected. Copy <b>.env.example</b> to <b>.env</b> and add your Supabase URL and key, then restart.
            </div>
        )}
        <Outlet/>
        </>
    )
}

export default Layout
