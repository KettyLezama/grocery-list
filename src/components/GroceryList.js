import GroceryItem from "./GroceryItem";

export default function GroceryList({
  groceries,
  onEditGroceryItem,
  onRemoveGroceryItem,
  onToggleItem,
}) {
  return (
    <div className="grocery-list">
      {groceries.length !== 0 ? (
        groceries.map((item) => (
          <GroceryItem
            key={item.id}
            item={item}
            onEditGroceryItem={onEditGroceryItem}
            onRemoveGroceryItem={onRemoveGroceryItem}
            onToggleItem={onToggleItem}
          />
        ))
      ) : (
        <p className="no-items-message">No items in the list.</p>
      )}
    </div>
  );
}
