import React from 'react'

function RiskScore({task}) {
    const today = new Date();
    const deadlineDate = new Date(task.deadline)
    const diffTime = deadlineDate-today 
    const daysLeft = Math.ceil(diffTime/(1000*60*60*24))

    let score = 0
    if(task.priority === "High") score+=50;
    if(daysLeft <=3) score+=30;
    if (task.hour >5) score+=20;

    const color = score >= 80 ? "text-red-600" : score >=50 ? "text-yellow-600" : "text-green-600";

    return (
        <div className={`mt-2 text-sm font font-semibold ${color}`}>
            Risk Score: {score}/100
        </div>
        
    )
}

export default RiskScore
