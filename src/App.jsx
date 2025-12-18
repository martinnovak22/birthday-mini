import "./App.css";
import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Loading } from "./components/Loading.jsx";
import { SoundProvider } from "./contexts/SoundContext.jsx";
import { ToastProvider } from "./components/Toast.jsx";
import { Layout } from "./components/Layout.jsx";
import { GameProvider } from "./contexts/GameContext.jsx";

const Garden = lazy(() =>
	import("./components/Garden.jsx").then((module) => ({
		default: module.Garden,
	})),
);
const Welcome = lazy(() =>
	import("./components/Welcome.jsx").then((module) => ({
		default: module.Welcome,
	})),
);

// Lazy load new pages
const Farm = lazy(() =>
	import("./pages/Farm.jsx").then((module) => ({ default: module.Farm })),
);
const Inventory = lazy(() =>
	import("./pages/Inventory.jsx").then((module) => ({
		default: module.Inventory,
	})),
);
const Crafting = lazy(() =>
	import("./pages/Crafting.jsx").then((module) => ({
		default: module.Crafting,
	})),
);
const Quests = lazy(() =>
	import("./pages/Quests.jsx").then((module) => ({ default: module.Quests })),
);
const NotFound = lazy(() =>
	import("./pages/NotFound.jsx").then((module) => ({
		default: module.NotFound,
	})),
);

function App() {
	const [user, setUser] = useState(null);
	const [loadingUser, setLoadingUser] = useState(true);

	const authPromise = import("./utils/firebase.js").then((m) => m.auth);
	const authStateChangedPromise = import("firebase/auth").then(
		(m) => m.onAuthStateChanged,
	);

	useEffect(() => {
		let unsub;

		Promise.all([authPromise, authStateChangedPromise]).then(
			([auth, onAuthStateChanged]) => {
				unsub = onAuthStateChanged(auth, (u) => {
					setUser(u);
					setLoadingUser(false);
				});
			},
		);

		return () => unsub?.();
	}, [authPromise, authStateChangedPromise]);

	if (loadingUser) {
		return (
			<main className="app">
				<Loading title={"Loading user…"} />
			</main>
		);
	}

	return (
		<main className={"app"}>
			<BrowserRouter>
				<SoundProvider>
					<ToastProvider />
					<div className={"background"} />
					<Suspense fallback={<Loading title="Loading..." />}>
						{!user ? (
							<Welcome />
						) : (
							<GameProvider user={user}>
								<Routes>
									<Route path="/" element={<Layout />}>
										<Route index element={<Garden />} />
										<Route path="farm" element={<Farm />} />
										<Route path="inventory" element={<Inventory />} />
										<Route path="crafting" element={<Crafting />} />
										<Route path="quests" element={<Quests />} />
										<Route path="*" element={<NotFound />} />
									</Route>
								</Routes>
							</GameProvider>
						)}
					</Suspense>
				</SoundProvider>
			</BrowserRouter>
		</main>
	);
}

export default App;
