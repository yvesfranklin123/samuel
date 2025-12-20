'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface AdminContextType {
    isSidebarMini: boolean;
    toggleSidebar: () => void;
    darkMode: boolean;           // Nouvel état
    toggleDarkMode: () => void;  // Nouvelle fonction
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: React.ReactNode }) {
    const [isSidebarMini, setIsSidebarMini] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    // Initialisation : Vérifier le localStorage ou la préférence système au chargement
    useEffect(() => {
        const savedTheme = localStorage.getItem("nest_theme");
        if (savedTheme === "dark") {
            setDarkMode(true);
            document.documentElement.classList.add("dark");
        }
    }, []);

    // Gestion de la Sidebar (inchangé)
    const toggleSidebar = () => {
        setIsSidebarMini(prev => !prev);
    };
    
    // Effet pour la Sidebar
    useEffect(() => {
        const body = document.body;
        if (isSidebarMini) {
            body.classList.add('aside-mini');
        } else {
            body.classList.remove('aside-mini');
        }
    }, [isSidebarMini]);

    // Gestion du Dark Mode
    const toggleDarkMode = () => {
        setDarkMode(prev => {
            const newMode = !prev;
            if (newMode) {
                document.documentElement.classList.add("dark"); // Ajoute class="dark" à <html>
                localStorage.setItem("nest_theme", "dark");
            } else {
                document.documentElement.classList.remove("dark");
                localStorage.setItem("nest_theme", "light");
            }
            return newMode;
        });
    };

    return (
        <AdminContext.Provider value={{ isSidebarMini, toggleSidebar, darkMode, toggleDarkMode }}>
            {children}
        </AdminContext.Provider>
    );
}

export function useAdminContext() {
    const context = useContext(AdminContext);
    if (!context) {
        throw new Error("useAdminContext must be used within an AdminProvider");
    }
    return context;
}