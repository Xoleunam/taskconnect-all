import React from "react";
import { useRoutes } from "react-router-dom";
import Home from "../Pages/Home"
import Login from "../Pages/Login"
import Equipos from "../Pages/Equipos";
import Perfil from "../Pages/Perfil";
import { useAuth } from "../hooks/useAuth";
import Loading from "../components/Loading/Loading";
import Registro from "../Pages/Registro";

const AppRoutes = () => {
    const { user, loading } = useAuth();

    if (loading) return <Loading />;

    let routes = useRoutes([
        { path: "/login", element: <Login /> },
        { path: "/registro", element: <Registro/>},
        { path: "/", element: user ? <Equipos /> : <Login /> },
        { path: "/tareas", element: user ? <Home /> : <Login /> },
        { path: "/equipos", element: user ? <Equipos /> : <Login /> },
        { path: "/perfil", element: user ? <Perfil /> : <Login /> },
    ]);

    return routes;
};

export default AppRoutes;
