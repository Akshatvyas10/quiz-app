import React from 'react'
import blueStar from '../../assets/image/addQuiz.jpg';
    
    interface quizCard{
      
        PlayGame :(QuizName:string, Detail:string)=>void;
        QuizName : string;
        Detail :string;
    }

const ShowQuizCard:React.FC<quizCard> = (props) => {
  return (
    
    <div
        className="bg-cover bg-center h-96 rounded-2xl p-4 cursor-pointer bg-blue-200 flex flex-col justify-between"
        style={{ backgroundImage: `url(${blueStar})` }}
        onClick={()=> props.PlayGame(props.QuizName,props.Detail)}
    >
        <h1 className="text-center text-white font-bold text-lg">{props.QuizName}</h1>
    </div>
  

  )
}

export default ShowQuizCard