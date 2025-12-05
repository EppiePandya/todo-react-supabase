import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../supabaseClient";

export default function UpdateTodo() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState("");

  const fetchTodo = async () => {
    const { data } = await supabase
      .from("todos")
      .select("*")
      .eq("id", id)
      .single();

    setTask(data.task);
  };

  const updateTodo = async () => {
    await supabase.from("todos").update({ task }).eq("id", id);
    navigate("/list");
  };

  useEffect(() => {
    fetchTodo();
  }, []);

  return (
    <div>
      <h2>Update Todo</h2>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        type="text"
      />

      <button onClick={updateTodo}>Save</button>
    </div>
  );
}
