import { signOut } from "firebase/auth";
import download from "../assets/download.png";
import info from "../assets/info.png";
import off from "../assets/off.png";
import restart from "../assets/restart.png";
import { auth } from "../utils/firebase.js";
import makeBouquetImage from "../utils/makeBouquetImage.js";
import { ConfirmationToast } from "./ConfirmationToast.jsx";
import { Footer } from "./Footer.jsx";
import { OnboardingToast } from "./OnboardingToast.jsx";
import { SelectionToast } from "./SelectionToast.jsx";
import { User } from "./User.jsx";


const GardenMenu = ({ garden, onReset, toast, onClose }) => {
	const blooms = garden ? garden.filter((p) => p.water === 5) : [];
	const hasStarted = garden ? garden.some((p) => p.water >= 0) : false;
	const allFinished = garden ? garden.every((p) => !p.finished) : true;

	return (
		<>
			<button
				type={"button"}
				className={"button button-side-menu"}
				disabled={!hasStarted}
				onClick={() => {
					onClose();
					toast(
						<ConfirmationToast
							onYes={onReset}
							toast={toast}
							title={"Start again"}
							text={"Do you want to start with fresh garden?"}
						/>,
					);
				}}
			>
				Start again
				<img src={restart} alt={"restart"} className={"menu-icon"} />
			</button>

			<button
				type={"button"}
				className={"button button-side-menu"}
				onClick={() => {
					onClose();
					toast(
						<SelectionToast
							toast={toast}
							onCustomSelect={() =>
								makeBouquetImage(blooms, {
									fileName: "our-bouquet.png",
								})
							}
							blooms={blooms}
						/>,
					);
				}}
				disabled={allFinished}
			>
				Download bouquet
				<img src={download} alt={"download"} className={"menu-icon"} />
			</button>
		</>
	);
};

const InventoryMenu = () => {
	return (
		<div style={{ padding: "10px 0", borderBottom: "1px solid #eee", marginBottom: "10px" }}>
			<p style={{ fontSize: "0.9rem", color: "#666", margin: "0 0 5px" }}>Inventory Options</p>
			{/* Placeholder for future inventory actions like Sort/Filter */}
			<button type="button" className="button button-side-menu" disabled>
				Sort Items (Soon)
			</button>
		</div>
	);
};

export const SideMenu = ({
	isOpen,
	onClose,
	currentPath, // New prop
	user,
	profile,
	garden,
	onReset,
	toast,
	isAdmin,
	isTurboMode,
	setIsTurboMode,
	isSoundEnabled,
	setIsSoundEnabled,
}) => {
	const name = isAdmin ? `⭐ ${user.displayName}` : user.displayName;

	return (
		<div className={"side-menu"}>
			{isOpen ? (
				<button
					type={"button"}
					onClick={onClose}
					className={`menu-overlay ${isOpen ? "open" : ""}`}
					aria-label={"Close menu"}
				/>
			) : null}

			<div className={`side-menu ${isOpen ? "open" : ""}`}>
				<h1>Menu</h1>
				<button type={"button"} className={"close-btn"} onClick={onClose}>
					×
				</button>
				<User profile={profile} name={name} />

				{/* Settings Section (Common) */}
				<div className="menu-section">
					{isAdmin ? (
						<label className={"checkbox-wrapper"}>
							<span>Turbo Mode 🚀</span>
							<input
								type={"checkbox"}
								id={"cheat"}
								checked={isTurboMode}
								onChange={(e) => setIsTurboMode(e.target.checked)}
							/>
							<span className={"checkbox-box"} />
						</label>
					) : null}
					<label className={"checkbox-wrapper"}>
						<span>Sound Effects 🔊</span>
						<input
							type={"checkbox"}
							id={"sound"}
							checked={isSoundEnabled}
							onChange={(e) => setIsSoundEnabled(e.target.checked)}
						/>
						<span className={"checkbox-box"} />
					</label>
				</div>

				{/* Route Specific Actions */}
				{currentPath === "/" && (
					<GardenMenu
						garden={garden}
						onReset={onReset}
						toast={toast}
						onClose={onClose}
					/>
				)}

				{currentPath === "/inventory" && (
					<InventoryMenu />
				)}

				{/* Global Actions (Common) */}
				<button
					type={"button"}
					className={"button button-side-menu"}
					onClick={() => {
						onClose();
						toast(
							<OnboardingToast
								toast={{
									dismiss: () => {
										toast.dismiss();
									},
								}}
							/>,
							{ duration: Infinity },
						);
					}}
				>
					How to play
					<img src={info} alt={"info"} className={"menu-icon"} />
				</button>

				<button
					type={"button"}
					className={"button button-side-menu"}
					onClick={() => {
						onClose();
						toast(
							<ConfirmationToast
								onYes={() => signOut(auth)}
								toast={toast}
								title={"Logout"}
								text={"Do you want to logout?"}
							/>,
						);
					}}
				>
					Logout
					<img src={off} alt={"logout"} className={"menu-icon"} />
				</button>

				<Footer />
			</div>
		</div>
	);
};
