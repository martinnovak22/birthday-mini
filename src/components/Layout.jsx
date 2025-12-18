import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useGame } from "../contexts/GameContext.jsx";
import { useSound } from "../contexts/SoundContext.jsx";
import { SideMenu } from "./SideMenu.jsx";
import { storageManager } from "../utils/storageManager.js";
import { useSwipe } from "../hooks/useSwipe.js";
import "./Layout.css";

const PAGE_TITLES = {
    "/": "Flower Garden",
    "/farm": "Farm",
    "/inventory": "Inventory",
    "/crafting": "Crafting",
    "/quests": "Quests",
};

export function Layout() {
    const { pathname } = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    const {
        user,
        garden,
        profile,
        resetGarden,
        isAdmin
    } = useGame();

    const { isSoundEnabled, setIsSoundEnabled } = useSound();
    const [isTurboMode, setIsTurboMode] = useState(() => storageManager.getTurboMode());

    const pageTitle = PAGE_TITLES[pathname] || "Birthday Mini";

    useSwipe({
        onSwipeLeft: () => setMenuOpen(false),
    });

    return (
        <div className="layout">
            {/* Header with Menu Button */}
            <header className="header-bar">
                <button
                    type="button"
                    className="menu-toggle"
                    onClick={() => setMenuOpen(true)}
                    aria-label="Open Menu"
                >
                    ☰
                </button>
                <h1>{pageTitle}</h1>
            </header>

            <SideMenu
                isOpen={menuOpen}
                onClose={() => setMenuOpen(false)}
                currentPath={pathname}
                user={user}
                profile={profile}
                garden={garden}
                onReset={resetGarden}
                toast={toast}
                isAdmin={isAdmin}
                isTurboMode={isTurboMode}
                setIsTurboMode={(val) => {
                    setIsTurboMode(val);
                    storageManager.setTurboMode(val);
                }}
                isSoundEnabled={isSoundEnabled}
                setIsSoundEnabled={setIsSoundEnabled}
            />

            <main className="content">
                <Outlet />
            </main>

            <nav className="bottom-nav">
                <Link to="/" className={`nav-item ${pathname === "/" ? "active" : ""}`}>
                    <span className="icon">🌸</span>
                    <span className="label">Garden</span>
                </Link>
                <Link to="/farm" className={`nav-item ${pathname === "/farm" ? "active" : ""}`}>
                    <span className="icon">🌾</span>
                    <span className="label">Farm</span>
                </Link>
                <Link to="/crafting" className={`nav-item ${pathname === "/crafting" ? "active" : ""}`}>
                    <span className="icon">🔨</span>
                    <span className="label">Craft</span>
                </Link>
                <Link to="/inventory" className={`nav-item ${pathname === "/inventory" ? "active" : ""}`}>
                    <span className="icon">🎒</span>
                    <span className="label">Items</span>
                </Link>
                <Link to="/quests" className={`nav-item ${pathname === "/quests" ? "active" : ""}`}>
                    <span className="icon">📜</span>
                    <span className="label">Quests</span>
                </Link>
            </nav>
        </div>
    );
}
