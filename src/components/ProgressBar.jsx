import React from 'react'

function ProgressBar({ progress }) {
  return (
    <div className="mb-6">

      <div className="flex justify-between">

        <span>Progress</span>

        <span>
          {progress}%
        </span>

      </div>

      <div className="w-full bg-gray-200 rounded-full h-4">

        <div
          className="
          bg-green-500
          h-4
          rounded-full
          "
          style={{
            width: `${progress}%`,
          }}
        ></div>

      </div>

    </div>
  );
}

export default ProgressBar;