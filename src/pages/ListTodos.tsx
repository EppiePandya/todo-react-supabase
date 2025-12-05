import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../supabaseClient";

export default function ListTodos() {
  const [todos, setTodos] = useState<any[]>([]);

  const fetchTodos = async () => {
    const { data } = await supabase.from("todos").select("*");
    setTodos(data || []);
  };

  const deleteTodo = async (id: number) => {
    await supabase.from("todos").delete().eq("id", id);
    fetchTodos();
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div>
      <h2>All Todos</h2>

      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Task</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {todos.map((t) => (
            <tr key={t.id}>
              <td>{t.task}</td>

              <td>
                <Link to={`/update/${t.id}`}>
                  <button>Update</button>
                </Link>

                <button
                  style={{ marginLeft: 10 }}
                  onClick={() => deleteTodo(t.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
