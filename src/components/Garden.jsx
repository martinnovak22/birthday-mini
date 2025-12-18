import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useSound } from "../contexts/SoundContext.jsx";
import { useGame } from "../contexts/GameContext.jsx"; // IMPORT CHANGED
import { useSwipe } from "../hooks/useSwipe.js";
import { storageManager } from "../utils/storageManager.js";
import { ErrorRefresh } from "./Error.jsx";
import { FlowerSelectToast } from "./FlowerSelectToast.jsx";
import { Loading } from "./Loading.jsx";
import { OnboardingToast } from "./OnboardingToast.jsx";
import Plot from "./Plot.jsx";
// SideMenu removed from here

const FLOWERS = [
	"🌸",
	"🌺",
	"🌻",
	"🏵️",
	"🌼",
	"🪻",
	"🥀",
	"🌷",
	"🌹",
	"💮",
	"🪷",
];

export const Garden = () => { // No props
	const {
		garden,
		// profile removed as unused here (was passed to SideMenu)
		isLoading,
		error,
		sparkle,
		water,
		plant,
		// resetGarden removed as unused here (was passed to SideMenu)
		clearSparkle,
		reload,
		activePlot,
		setActivePlot,
		// isAdmin removed as unused here
	} = useGame(); // HOOK CHANGED

	// menuOpen state removed
	const [isTurboMode, setIsTurboMode] = useState(() =>
		storageManager.getTurboMode(),
	);

	const [hasSeenOnboarding, setHasSeenOnboarding] = useState(() =>
		storageManager.getHasSeenOnboarding(),
	);

	// Sound context usage remains? No, SideMenu used setters. Garden doesn't need setters if menu is gone?
	// Garden passes isTurboMode to Plot.

	// SideMenu moved to Layout, so we don't need menu state here.

	useEffect(() => {
		storageManager.setTurboMode(isTurboMode);
	}, [isTurboMode]);

	useEffect(() => {
		if (!hasSeenOnboarding) {
			toast(
				<OnboardingToast
					toast={{
						dismiss: () => {
							storageManager.setHasSeenOnboarding(true);
							setHasSeenOnboarding(true);
							toast.dismiss();
						},
					}}
				/>,
				{ duration: Infinity },
			);
		}
	}, [hasSeenOnboarding]);

	if (!garden) return null;

	return (
		<>
			<section className={"ground"}>
				{garden.map((plot, i) => (
					<Plot
						key={i.toString()}
						{...plot}
						onWater={() => water(i)}
						showParticles={sparkle.has(i)}
						isHighlighted={activePlot === i}
						onSeedClick={() => {
							setActivePlot(i);
							toast(
								<FlowerSelectToast
									toast={toast}
									flowers={FLOWERS}
									onSelect={(flower) => {
										setActivePlot(null);
										plant(i, flower);
									}}
								/>,
								{
									id: "flower-select-toast",
									data: {
										onClose: () => setActivePlot(null),
									},
								},
							);
						}}
						onParticlesDone={() => clearSparkle(i)}
						isTurboMode={isTurboMode}
					/>
				))}
			</section>
		</>
	);
};
