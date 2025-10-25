import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Weather from "./pages/Weather"

export default function App() {
  return (
    <BrowserRouter>
      <nav className="bg-gray-800 p-4 flex justify-center gap-4">
        <Link className="text-blue-400 hover:underline" to="/">Home</Link>
        <Link className="text-blue-400 hover:underline" to="/weather">Weather</Link>
      </nav>

      <main className="p-6 text-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/weather" element={<Weather />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

// import { useState } from 'react'

// export default function App() {
//   const [tasks, setTasks] = useState([
//     { id: 1, text: "Learn React basics"}, /* the different pages */ 
//     { id: 2, text: "Add Tailwind styles"},
//   ]);

//   const addTask = () => {
//     const newTask = { id: Date.now(), text: `New task #${tasks.length + 1}` };
//     setTasks([...tasks, newTask]);
//   };

//   return (
//     <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
//       <header classNme="text-3xl font-bold mb-6">React + Tailwind Demo</header>

//       <ul className="w-full max-w-md space-y-2">
//         {tasks.map((task) => (
//           <li
//             key={task.id}
//             className="bg-gray-800 px-4 py-2 rounded-lg shadow hover:bg-gray-700 transition"
//           >
//             {task.text}
//           </li>
//         ))}
//       </ul>
//       <button
//         onClick={addTask}
//         className="mt-6 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium"
//         >
//           Add Task
//         </button>
//     </div>
//   );
// }
