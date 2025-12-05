// import React from 'react';
// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.tsx</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

import { Routes, Route, Link } from "react-router-dom";
import PlusAdd from "./pages/PlusAdd";
import ListTodos from "./pages/ListTodos";
import UpdateTodo from "./pages/UpdateTodo";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Todo App</h1>

      <nav>
        <Link to="/">Add Todo</Link> |{" "}
        <Link to="/list">Show Todos</Link>
      </nav>
      <hr />

      <Routes>
        <Route path="/" element={<PlusAdd />} />
        <Route path="/list" element={<ListTodos />} />
        <Route path="/update/:id" element={<UpdateTodo />} />
      </Routes>
    </div>
  );
}
