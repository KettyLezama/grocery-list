import { useState } from "react";
import AddItemForm from "./components/AddItemForm";
import GroceryList from "./components/GroceryList";

const initialGroceries = [
  { id: 48573, name: "Milk", quantity: 1, purchased: false },
  { id: 47569, name: "Eggs", quantity: 1, purchased: false },
  { id: 49857, name: "Bread", quantity: 2, purchased: false },
  { id: 48576, name: "Apples", quantity: 5, purchased: false },
];

export default function App() {
  const [groceries, setGroceries] = useState(initialGroceries);

  function handleAddGroceryItem(item) {
    setGroceries((prevGroceries) => [...prevGroceries, item]);
  }

  function handleEditGroceryItem(item) {
    setGroceries((prevGroceries) =>
      prevGroceries.map((i) =>
        i.id === item.id
          ? { ...i, name: item.name, quantity: item.quantity }
          : i
      )
    );
  }

  function handleRemoveGroceryItem(id) {
    setGroceries((prevGroceries) =>
      prevGroceries.filter((item) => item.id !== id)
    );
  }

  function handleToggleItem(item) {
    setGroceries((prevGroceries) =>
      prevGroceries.map((i) =>
        i.id === item.id ? { ...i, purchased: !item.purchased } : i
      )
    );
  }

  return (
    <div className="App">
      <main className="grocery-list-wrapper">
        <h1>Comprame</h1>
        <AddItemForm onAddGroceryItem={handleAddGroceryItem} />
        <GroceryList
          groceries={groceries}
          onEditGroceryItem={handleEditGroceryItem}
          onRemoveGroceryItem={handleRemoveGroceryItem}
          onToggleItem={handleToggleItem}
        />
      </main>
    </div>
  );
}
