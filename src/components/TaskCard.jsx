import { FaTrash, FaEdit, FaCheckCircle } from "react-icons/fa";
import PriorityBadge from "./PriorityBadge";
import DeadlineWarning from "./DeadlineWarning";
import RiskScore from "./RiskScore";

function TaskCard({
  task,
  handleDeleteTask,
  handleEditTask,
  handleToggleComplete,
}) {

  const borderColor = task.priority === "High" ? "border-red-500" : task.priority === "Medium" ? "border-yellow-500" : "border-green-500"

  return (

    <div
      className={`bg-white rounded-2xl shadow-lg border-l-8 ${borderColor} p-5 mt-4 hover:shadow-xl transition `} >

      <h3 className= {`text-xl font-bold text-slate-800 mb-2 ${task.completed ? "line-through text-gray-400" : "font-bold text-lg"}`} >
        {task.taskName}
      </h3>
      <PriorityBadge priority= {task.priority} />

      <p>
        Deadline:
        {task.deadline}
      </p>
      <DeadlineWarning task = {task} />

      <p>
        Hours:
        {task.hours}
      </p>
      <RiskScore task={task} />

      <div className="flex gap-4 mt-3">

        <FaEdit
          onClick={() =>
            handleEditTask(task) }
          className="cursor-pointer text-blue-500"
        />

        <FaTrash
          onClick={() =>
            handleDeleteTask(task.id) }
          className="cursor-pointer text-red-500"
        />

        <FaCheckCircle
          onClick={() =>
            handleToggleComplete(task.id) }
          className= {`cursor-pointer ${task.completed ? "text-green-500" : "text-gray-400"} 
          `}
        />


      </div>

    </div>

  );
}

export default TaskCard;