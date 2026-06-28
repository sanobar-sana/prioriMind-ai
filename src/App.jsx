import React, {useState, useEffect} from 'react';
import "./App.css";
import TaskCard from './components/TaskCard';
import Dashboard from "./components/Dashboard";
import ProgressBar from "./components/ProgressBar";
import AIRecommendation from './components/AIRecommendation';
import AiInsights from './components/AiInsights';
import VoiceInput from './components/VoiceInput';

function App() {
  const [taskName, setTaskName] = useState("")
  const [deadline, setDeadline] = useState("")
  const [hours, setHours] = useState("")
  const [editId, setEditId] = useState(null)
  const [priority, setPriority] = useState("Medium")

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks")
    return savedTasks ?
      JSON.parse(savedTasks) : []
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks]);

  
  const handleAddTask= () => {
  if(
    !taskName || !deadline|| !hours) return;
     if (editId) {
      const updatedTasks = tasks.map((task) => 
        task.id === editId ? {
          ...task,
          taskName,
          deadline,
          hours,
        } : task
      )
      setTasks(updatedTasks)
      setEditId(null);
      setPriority("Medium")
     }
     else {
       const newTask = {
       id: Date.now(),
       taskName, deadline, hours,
       completed: false,
       priority,
        }
       setTasks((prevTasks) => [
       ...prevTasks,
       newTask
        ])
      }
  setTaskName("")
  setDeadline("")
  setHours("")
  };

  const handleDeleteTask =(id) => {
  setTasks( tasks.filter ((task) => task.id !== id))
  };

  const handleToggleComplete = (id) => {
    const updatedTasks = tasks.map((task) => 
        task.id === id ? {...task, completed: !task.completed} : task)
    setTasks(updatedTasks)
  }

  const handleEditTask = (task) => {
    setTaskName(task.taskName)
    setDeadline(task.deadline)
    setHours(task.hours)
    setEditId(task.id)
    setPriority(task.priority)

    window.scrollTo({
        top:0,
        behavior: "smooth"
      })
  };

  const totalTasks= tasks.length
  const completedTasks = tasks.filter((task) => 
    task.completed).length ;
  const pendingTasks  = totalTasks - completedTasks
  const progress = totalTasks === 0 ? 0 : Math.round((completedTasks/ totalTasks)*100)
  


  return (
    <div className=" min-h-screen bg-linear-to-br from-slate-100 via-blue-50 to-purple-100 p-6 ">
      <div className='max-w-5xl mx-auto'>

      <div className='text-center mb-8'>
      <h1 className='text-5xl font-bold text-slate-800'>🚀 PrioriMind AI</h1>
      <p className='text-slate-500 mt-2'>
        AI Powered Productivity Companion
      </p>
      </div>

       {
       editId && (
         <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 p-3 rounded-lg mb-4">
         ✏️ Editing Task...
         </div>
       )
       }

      <div className=" bg-white p-6 rounded-2xl shadow-lg mb-6 ">

      <div className='flex items-center gap-2 mb-4'>
      <input
        className="w-full border border-gray-300 rounded-xl p-3 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400 "
        type="text"
        placeholder="Task Name"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
      />
      <VoiceInput 
      setTaskName = {setTaskName}
      />
      </div>
      
      <div>
        <p className='text-sm text-gray-500 mb-1'>
          Select Deadline
        </p>
      <input
        className="w-full border border-gray-300 rounded-xl p-3 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400 "
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />
      </div>

      <input
        className="w-full border border-gray-300 rounded-xl p-3 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400 "
        type="number"
        placeholder="Hours Required"
        value={hours}
        onChange={(e) => setHours(e.target.value)}
      />
      
      <div>
        <p className='text-sm text-gray-500 mb-1'>
          Set Priority
        </p>
      <select
         onChange={(e) =>
         setPriority(e.target.value) }
         className="w-full border border-gray-300 rounded-xl p-3 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400 " >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
      </select>
      </div>

      <button onClick = {handleAddTask}
         className="w-full bg-blue-600 text-white p-3 rounded-xl font-semibold mb-8 hover:bg-blue-700 transition">
        {editId ? "Update Task" : "Add Task"}
      </button>

        <Dashboard
        totalTasks={totalTasks}
        completedTasks={completedTasks}
        pendingTasks={pendingTasks}
      />

      <ProgressBar
        progress={progress}
      />

      <AiInsights tasks = {tasks} />

      {
      tasks.map((task) => (
        <TaskCard key={task.id} task = {task}
        handleDeleteTask={handleDeleteTask}
        handleEditTask={handleEditTask}
        handleToggleComplete= {handleToggleComplete}
        />
      ))  
      }

      </div>

      <AIRecommendation
      tasks = {tasks}
      />

    </div>
    </div>
  );
}

export default App;