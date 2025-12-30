import { useState } from "react";
import { ReactComponent as CheckIcon } from "../assets/circle-check-solid-full.svg";
import Button from "./Button";

export default function EditItemForm({
  item,
  onEditGroceryItem,
  onSetEditModeOn,
}) {
  const [quantity, setQuantity] = useState(item.quantity);
  const [itemName, setItemName] = useState(item.name);

  function handleSubmit(e) {
    e.preventDefault();

    const updatedItem = { ...item, name: itemName, quantity };

    onEditGroceryItem(updatedItem);
    onSetEditModeOn(false);
  }

  return (
    <form className="form-add-item" onSubmit={handleSubmit}>
      <select
        id="edit-select-quantity"
        className="edit-item-quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      >
        {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
          <option value={num} key={num}>
            {num}
          </option>
        ))}
      </select>
      <input
        className="edit-item-input"
        type="text"
        placeholder={"Enter an item..."}
        value={itemName}
        onChange={(e) => setItemName(e.target.value)}
      ></input>
      <Button className="edit-submit-button">
        <CheckIcon className="check-svg" onClick={handleSubmit} />
      </Button>
    </form>
  );
}
