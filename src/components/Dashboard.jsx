import React from 'react'

function Dashboard({
  totalTasks,
  completedTasks,
  pendingTasks,
}) {

  return (
    <div className="grid grid-cols-3 md:grid-cols-3 gap-4 mb-6">

        <div className=" bg-blue-100 border-2 border-blue-400 rounded-2xl p-5 text-center shadow-lg ">
            <h3 className=" text-lg font-semibold text-blue-700 ">
                Total Tasks :
            </h3>

            <p className=" text-3xl font-extrabold text-blue-900" >
                {totalTasks}
            </p>
        </div>

      <div className="bg-green-100 border-2 border-green-400 rounded-2xl p-5 text-center shadow-lg ">
            <h3 className=" text-lg font-semibold text-blue-700 ">
                Done :
            </h3>

            <p className=" text-3xl font-extrabold text-blue-900" >
                {completedTasks}
            </p>
      </div>

      <div className="bg-red-100 border-2 border-red-400 rounded-2xl p-5 text-center shadow-lg ">
        <h3 className=" text-lg font-semibold text-blue-700 ">
                Pending :
            </h3>

            <p className=" text-3xl font-extrabold text-blue-900" >
                {pendingTasks}
            </p>
      </div>

    </div>
  );
}

export default Dashboard;