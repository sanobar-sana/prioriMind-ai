import React from 'react'

function AiInsights({tasks}) {
    const pendingTasks = tasks.filter (task => !task.completed)
    const highPriority = pendingTasks.filter (task => task.priority === "High")
    const urgentTasks = pendingTasks.filter (task => {
         const today = new Date();
         const deadlineDate = new Date(task.deadline)
         const diffTime = deadlineDate-today 
         const daysLeft = Math.ceil(diffTime/(1000*60*60*24))
         return daysLeft <= 3
    })

    return (

    <div
      className=" bg-white rounded-2xl shadow-lg p-5 mt-6 ">

      <h2
        className=" text-xl font-bold mb-4 ">
        📊 AI Insights
      </h2>

      <p>
        🔥 High Priority Tasks:
        {highPriority.length}
      </p>

      <p>
        ⏰ Urgent Tasks:
        {urgentTasks.length}
      </p>

      <p>
        📋 Pending Tasks:
        {pendingTasks.length}
      </p>

    </div>

  );
}

export default AiInsights;