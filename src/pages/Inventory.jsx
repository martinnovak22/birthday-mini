import { useState } from "react";
import toast from "react-hot-toast";
import "./Inventory.css";

const MOCK_ITEMS = [
    { id: 1, name: "Sunflower Seed", icon: "🌻", type: "seed", value: 5, quantity: 10 },
    { id: 2, name: "Rose", icon: "🌹", type: "flower", value: 15, quantity: 3 },
    { id: 3, name: "Tulip Bulb", icon: "🌷", type: "seed", value: 8, quantity: 7 },
    { id: 4, name: "Daisy", icon: "🌼", type: "flower", value: 12, quantity: 5 },
    { id: 5, name: "Wood", icon: "🪵", type: "material", value: 2, quantity: 25 },
];

export function Inventory() {
    const [items, setItems] = useState(MOCK_ITEMS);

    const handleSell = (item) => {
        if (item.quantity <= 0) return;

        // Simulate selling logic
        const soldAmount = 1;
        const income = item.value * soldAmount;

        setItems((prevItems) =>
            prevItems
                .map((i) =>
                    i.id === item.id ? { ...i, quantity: i.quantity - soldAmount } : i
                )
                .filter((i) => i.quantity > 0)
        );

        toast.success(`Sold 1 ${item.name} for ${income} coins!`);
        console.log(`[Inventory] Sold ${item.name} (ID: ${item.id}) for ${income}`);
    };

    return (
        <div className="inventory-page">
            {items.length === 0 ? (
                <div className="empty-state">
                    <p>Your inventory is empty.</p>
                </div>
            ) : (
                <div className="inventory-grid">
                    {items.map((item) => (
                        <div key={item.id} className="inventory-item">
                            <div className="item-icon">{item.icon}</div>
                            <div className="item-details">
                                <h3>{item.name}</h3>
                                <p className="item-type">{item.type}</p>
                                <p className="item-quantity">x{item.quantity}</p>
                            </div>
                            <button
                                className="sell-btn"
                                onClick={() => handleSell(item)}
                            >
                                Sell ({item.value})
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
