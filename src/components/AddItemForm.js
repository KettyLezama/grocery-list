import { useState } from "react";
import Button from "./Button";

export default function AddItemForm({ onAddGroceryItem }) {
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("quantity");

  function handleSubmit(e) {
    e.preventDefault();

    if (!itemName || quantity === "quantity") return;

    const id = crypto.randomUUID();
    const newGroceryItem = {
      id,
      name: itemName,
      quantity,
      purchased: false,
    };

    onAddGroceryItem(newGroceryItem);
    setItemName("");
    setQuantity("quantity");
  }

  return (
    <form className="form-add-item" onSubmit={handleSubmit}>
      <select
        id="select-quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      >
        <option value="quantity">Select Quantity</option>
        {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
          <option value={num} key={num}>
            {num}
          </option>
        ))}
      </select>

      <input
        id="form-add-item-input"
        type="text"
        placeholder="Enter an item..."
        value={itemName}
        onChange={(e) => setItemName(e.target.value)}
      />
      <Button>Add</Button>
    </form>
  );
}
