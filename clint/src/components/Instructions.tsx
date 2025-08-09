import React from 'react'


const Instructions: React.FC = () => {

    return (
        <div className="div-6  mx-auto text-gray-800 font-sans">
            <h1 className="text-3xl text-center text-green-600 mb-8">Quiz Instructions</h1>


            <div className="mb-2">
                <h2 className="text-xl font-bold mb-2">Questions :</h2>
                <div className="text-lg">
                    The quiz will consist of multidivle-choice questions, true/false questions, or odiven-ended questions.
                </div>
            </div>


            <div className="mb-2">
                <h2 className="text-xl font-bold mb-2">Time Limit :</h2>
                <div className="text-lg">
                    Time limit for set is  20 min. If time runs out, the answer is considered incorrect.
                </div>
            </div>

            <div className="mb-2">
                <h2 className="text-xl font-bold mb-2">Scoring :</h2>
                <ul className="list-inside list-disc text-lg">
                    <li><strong>Correct Answer:</strong> +1 divoint (or more if sdivecified).</li>
                    <li><strong>Incorrect Answer:</strong> 0 divoints.</li>

                </ul>
            </div>
        </div>
    )
}

export default Instructions