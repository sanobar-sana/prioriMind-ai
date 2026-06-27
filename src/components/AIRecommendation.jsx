import React, {useState} from 'react'
import { getAIRecommendation } from '../services/geminiService';

function AIRecommendation({tasks}) {

    const [aiText, setAiText] = useState("")
    const [loading, setLoading] = useState(false);

    const pendingTasks = tasks.filter((task) => !task.completed)
    let message = "No tasks available";
    
    if (pendingTasks.length>0){
        const highPriorityTask = pendingTasks.find((task) => task.priority=== "High")
        if(highPriorityTask) {
            message= `Focus on ${highPriorityTask.taskName}. It is high priority. `
        } else {
            message= `You have ${pendingTasks.length} pending tasks. `
        }
    }
    if( tasks.length >0 && pendingTasks.length===0){
        message= "Great job! All tasks completed.";
    }
    
    const generateAI = async() => {
        try{
            setLoading(true)
            const response = await getAIRecommendation(tasks)
            setAiText(response);
        }
        catch(error) {
            console.log(error);
            setAiText("Failed to generate recommendation")      
        }
        finally {
            setLoading(false)
        }
    };


  return (

    <div
      className="bg-linear-to-r from-blue-100 to-purple-100 border border-blue-200 rounded-2xl p-5 mt-6 shadow-lg ">
      <h2
        className="font-bold text-lg mb-2 ">
        🤖 AI Recommendation
      </h2>

      <p>{message}</p>

      <button
         onClick={generateAI}
         className=" bg-blue-500 text-white px-4 py-2 rounded mt-3 ">
         {loading ? "Generating..." : "Generate AI Advice"}
      </button>

      {
       aiText && (
       <div
       className="mt-4 bg-white p-3 rounded-lg whitespace-pre-line " >
       {aiText}
       </div>
        )
     }

    <div className= " text-center mt-10 text-gray-500 ">
       Built with React + Gemini AI
    </div>

    </div>



  );
}

export default AIRecommendation;
    