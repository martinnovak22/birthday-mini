import { createContext, useContext } from "react";
import { useGarden } from "../hooks/useGarden";

const GameContext = createContext(null);

export function GameProvider({ children, user }) {
    const gardenState = useGarden(user);

    return (
        <GameContext.Provider value={{ ...gardenState, user }}>
            {children}
        </GameContext.Provider>
    );
}

export function useGame() {
    const context = useContext(GameContext);
    if (!context) {
        throw new Error("useGame must be used within a GameProvider");
    }
    return context;
}
