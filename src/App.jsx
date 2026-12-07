import TodoList from "@/components/TodoList.jsx";
import TodoAdd from "@/components/TodoAdd.jsx";
import FilterTabs from "@/components/FilterTabs.jsx";
import Notification from "@/components/Notification.jsx";

function App() {
  return (
    <>
      <Notification />
      <div className="max-w-[800px] mx-auto px-[55px] text-white my-[50px]">
        <h1 className="text-2xl font-semibold">Todo List</h1>
        <FilterTabs />
        <TodoList />
        <TodoAdd />
      </div>
    </>
  );
}

export default App
