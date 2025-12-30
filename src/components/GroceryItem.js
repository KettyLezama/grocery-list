import { useState } from "react";
import { ReactComponent as PencilIcon } from "../assets/pencil-solid-full.svg";
import EditItemForm from "./EditItemForm";
import Button from "./Button";

export default function GroceryItem({
  item,
  onEditGroceryItem,
  onRemoveGroceryItem,
  onToggleItem,
}) {
  const [editModeOn, setEditModeOn] = useState(false);

  return (
    <div className="grocery-item">
      <div className="item-wrapper">
        <input
          id={`purchase-checkbox-${item.id}`}
          type="checkbox"
          value={item.purchased}
          onChange={() => onToggleItem(item)}
          disabled={editModeOn ? "disabled" : ""}
        />
        <span
          className="item-name"
          style={item.purchased ? { textDecoration: "line-through" } : {}}
        >
          {editModeOn && !item.purchased ? (
            <EditItemForm
              item={item}
              onEditGroceryItem={onEditGroceryItem}
              onSetEditModeOn={setEditModeOn}
            />
          ) : (
            item.quantity + " " + item.name
          )}
        </span>
      </div>

      <div className="action-buttons">
        <PencilIcon
          className={`edit-button ${
            item.purchased ? "disabled" : editModeOn ? "edit-mode-on" : ""
          }`}
          onClick={() => setEditModeOn(item.purchased ? false : !editModeOn)}
        />
        <Button
          className="remove-button"
          onClick={() => onRemoveGroceryItem(item.id)}
        >
          &times;
        </Button>
      </div>
    </div>
  );
}
