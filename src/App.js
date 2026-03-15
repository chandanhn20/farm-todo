import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import ListToDoLists from "./ListTodoLists";
import ToDoList from "./ToDoList";

function App() {
  const [listSummaries, setListSummaries] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    reloadData().catch(console.error);
  }, []);

  async function reloadData() {
    try {
      const response = await axios.get("http://127.0.0.1:8000/todos");
      setListSummaries(response.data);
    } catch (error) {
      console.error("Error loading lists:", error);
    }
  }

  function handleNewToDoList() {
    const updateData = async () => {
      try {
        const newListData = {
          items: []
        };

        await axios.post("http://127.0.0.1:8000/todos", newListData);
        reloadData();
      } catch (error) {
        console.error("Error creating list:", error);
      }
    };

    updateData();
  }

  function handleDeleteToDoList(id) {
    const updateData = async () => {
      try {
        await axios.delete(`http://127.0.0.1:8000/todos/${id}`);
        reloadData();
      } catch (error) {
        console.error("Error deleting list:", error);
      }
    };

    updateData();
  }

  function handleSelectList(id) {
    console.log("Selecting item", id);
    setSelectedItem(id);
  }

  function backToList() {
    setSelectedItem(null);
    reloadData();
  }

  if (selectedItem === null) {
    return (
      <div className="App">
        <ListToDoLists
          listSummaries={listSummaries}
          handleSelectList={handleSelectList}
          handleNewToDoList={handleNewToDoList}
          handleDeleteToDoList={handleDeleteToDoList}
        />
      </div>
    );
  } else {
    return (
      <div className="App">
        <ToDoList listId={selectedItem} handleBackButton={backToList} />
      </div>
    );
  }
}

export default App;