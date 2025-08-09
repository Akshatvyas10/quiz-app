import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Swal from 'sweetalert2';
import { axiosInstance } from '../../Interceptor/AxiosInterceptor';


import { useNavigate } from 'react-router-dom';

// Define the schema with Zod
const QuizSchema = z.object({
    quiz_category_name: z.string().min(2, 'Enter Quiz Name'),
    quiz_category_Details: z.string().min(2, 'Enter Quiz Information'),
    questions: z.array(
        z.object({
            question: z.string().min(3, 'Enter Quiz Question'),
            options1: z.string().min(1, 'Option cannot be empty'),
            options2: z.string().min(1, 'Option cannot be empty'),
            options3: z.string().optional(),
            options4: z.string().optional(),
            answer: z.string().min(1, 'Answer is compulsory'),

        })
    ),
});

type QuizForm = z.infer<typeof QuizSchema>;

const CreateQuiz: React.FC = () => {
    const nevigate = useNavigate()
    const {
        handleSubmit,
        register,
        reset,
        formState: { errors, touchedFields },
    } = useForm<QuizForm>({
        resolver: zodResolver(QuizSchema),
    });


    const [fields, setFields] = useState<any>([
        {
            question: '',
            options: ['Option 1', 'Option 2'],
            answer: '',
            marks: '0',
        },
    ]);
    const addQuestion = () => {
        setFields([
            ...fields,
            {
                question: '',
                options: ['Option 1', 'Option 2'],
                answer: '',
                marks: '0',
            },
        ]);
    };
    const addOption = (index: number) => {
        const newFields = [...fields];
        newFields[index].options.push(`Option ${newFields[index].options.length + 1}`);
        setFields(newFields);
    };

    const removeOption = (index: number) => {
        const newFields = [...fields];
        if (newFields[index].options.length > 2) {
            newFields[index].options.pop();
            setFields(newFields);
        }
    };

    const removeQuestion = (index: number) => {
        const newFields = fields.filter((_: any, i: number) => i !== index);
        setFields(newFields);
    };


    const onSubmit = (data: QuizForm) => {
        console.log('field in on submmit', fields);  // Debug dynamically added questions

        console.log('data in on submmit', data);  // Debug dynamically added data

        console.log(data.questions[0].answer)
        if (data.questions.some((q) => q.options1 !== q.answer && q.options2 !== q.answer && q.options3 !== q.answer && q.options4 !== q.answer)) {
            Swal.fire({
                title: 'Answer not Match',
                text: 'Your quiz Answer is not matching with the options!',
                icon: 'warning',
            });
        } else {
            const submitData = data

            axiosInstance
                .post('quiz/add-quiz', submitData)
                .then((response) => {
                    console.log('Quiz Created:', response);
                    Swal.fire({
                        title: 'Quiz Created',
                        text: 'Your quiz has been Created successfully!',
                        icon: 'success',
                    });
                    nevigate('/admin/quizzes')
                    reset();

                })
                .catch(() => {
                    Swal.fire({
                        title: 'Quiz Exist',
                        text: 'Your quiz already exists!',
                        icon: 'error',
                    });
                });
        }
    };

    return (
        <>
            <div className="min-h-screen flex flex-col lg:flex-row items-center justify-center p-4">

                <form onSubmit={handleSubmit(onSubmit)} className="p-6 md:p-10 rounded-lg w-full lg:w-1/2">
                    <h2 className="text-2xl font-semibold mb-6 text-center">Build a Quiz That Engages!</h2>

                    <div className="mb-4 block">
                        {errors.quiz_category_name && touchedFields.quiz_category_name && (
                            <p className="text-red-500 text-sm">{errors.quiz_category_name.message}*</p>
                        )}
                        <label>Quiz Name</label>

                        <input
                            {...register('quiz_category_name')}
                            className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
                            placeholder="Enter the Quiz Name"
                        />
                    </div>

                    <div className="mb-4 block">
                        {errors.quiz_category_Details && touchedFields.quiz_category_Details && (
                            <span className="text-red-500">{errors.quiz_category_Details.message}*</span>
                        )}
                        <label>Quiz Details</label>
                        <textarea
                            rows={4}
                            {...register('quiz_category_Details')}
                            className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
                            placeholder="Enter the Quiz Details"
                        />

                    </div>
                    <button
                        type="submit"
                        className="bg-purple-600 fixed bottom-5 left-5 text-white py-3 px-6 rounded-3xl cursor-pointer hover:bg-purple-700 focus:outline-none focus:ring-4 focus:ring-purple-300 transition mb-4 shadow-lg transform hover:scale-105"
                    >
                        Create Quiz
                    </button>
                    <div className="mb-4 ">
                        <span className="text-gray-700 block mb-2">Questions</span>
                        {fields.map((item: any, index: number) => (
                            <div key={index} className="mb-4 border-2 bg-gray-50 p-4 rounded-2xl">
                                <label className="block mb-4">
                                    <span className="text-gray-700">Question {index + 1}</span>
                                    <input
                                        {...register(`questions.${index}.question`)}
                                        className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
                                        placeholder={`Enter question ${index + 1}`}
                                    />
                                    {errors.questions?.[index]?.question && touchedFields.questions?.[index]?.question && (
                                        <p className="text-red-500 text-sm">{errors.questions[index].question?.message}</p>
                                    )}
                                </label>

                                <div className="my-4 ">
                                    <span className="text-gray-700 block mb-2">Options</span>
                                    {item.options.map((_: any, i: number) => {
                                        const field = `options${i + 1}` as keyof QuizForm;
                                        const optionField: any = `questions.${index}.options${i + 1}`;
                                        return (
                                            <div key={i} className="mb-2">
                                                <input
                                                    {...register(optionField)}
                                                    type="text"
                                                    className="w-full border border-gray-300 rounded px-3 py-2"
                                                    placeholder={`Option ${i + 1}`}
                                                />
                                                {errors[field] && touchedFields && (
                                                    <p className="text-red-500 text-sm">{errors[field]?.message}</p>
                                                )}
                                            </div>
                                        );
                                    })}

                                    <div className='space-x-4 my-4'>
                                        {item.options.length < 4 ? <button type='button' onClick={() => addOption(index)} className="bg-green-500 text-white px-4 rounded-4xl cursor-pointer   hover:bg-green-600 transition">Add</button> : <button disabled className="bg-gray-300 text-white px-4 rounded-4xl cursor-not-allowed   hover:bg-gray-400 transition">Add</button>}
                                        {item.options.length > 2 ? <button type='button' onClick={() => removeOption(index)} className="bg-red-600 text-white px-4 rounded-4xl cursor-pointer   hover:bg-red-700 transition">Remove</button> : <button className="bg-gray-300 text-white px-4 rounded-4xl cursor-not-allowed    hover:bg-gray-400 transition" disabled>Remove</button>}
                                    </div>
                                </div>

                                <label className="block my-8">
                                    <span className="text-gray-700">Correct Answer</span>
                                    <input
                                        {...register(`questions.${index}.answer`)}
                                        type="text"
                                        className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
                                        placeholder="Enter the correct answer"
                                    />
                                    {errors.questions?.[index]?.answer && touchedFields.questions?.[index]?.answer && (
                                        <p className="text-red-500 text-sm">{errors.questions[index].answer?.message}</p>
                                    )}
                                </label>



                                {fields.length > 1 && <button type="button" onClick={() => removeQuestion(index)} className="bg-red-500 text-white py-1 px-4 rounded-3xl cursor-pointer hover:bg-red-600 transition mb-2">
                                    Remove Question
                                </button>}
                            </div>
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={addQuestion}
                        className="bg-orange-600 fixed bottom-5 right-5 text-white py-3 px-6 rounded-3xl cursor-pointer hover:bg-orange-700 focus:outline-none focus:ring-4 focus:ring-orange-300 transition mb-4 shadow-lg transform hover:scale-105"
                    >
                        Add New Question
                    </button>



                </form>
            </div>
        </>
    );
};

export default CreateQuiz;
