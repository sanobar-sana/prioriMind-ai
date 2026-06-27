import React from 'react'

function DeadlineWarning({task}) {

    const today = new Date();
    const deadlineDate = new Date(task.deadline)
    const diffTime = deadlineDate-today 
    const daysLeft = Math.ceil(diffTime/(1000*60*60*24))
    if (daysLeft > 3) return null;

    return (
    <div
      className=" bg-red-100 text-red-700 px-3 py-1 rounded-lg text-sm mt-2 " >
      ⚠ Deadline in {daysLeft} day(s)
    </div>
  );
}

export default DeadlineWarning;