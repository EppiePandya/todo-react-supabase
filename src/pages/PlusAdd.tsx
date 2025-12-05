import { useState } from "react";
import { supabase } from "../supabaseClient";

export default function PlusAdd() {
  const [task, setTask] = useState("");

  const addTodo = async () => {
    if (!task) return alert("Enter task");

    const { error } = await supabase.from("todos").insert([{ task }]);

    if (error) alert(error.message);
    else {
      alert("Added!");
      setTask("");
    }
  };

  return (
    <div>
      <h2>Add Todo</h2>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTodo}>Add</button>
    </div>
  );
}
