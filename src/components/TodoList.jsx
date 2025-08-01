import React, { useState } from 'react';

function TodoList() {
    const [todo, setTodo] = useState([]);
    const [input, setInput] = useState("");
    const [image, setImage] = useState(null);

    const addToDo = () => {
        if (input.trim() !== '') {
            setTodo([...todo, { id: Date.now(), text: input, completed: false, image: image }]);
            setInput(""); // Clear input after adding
            setImage(null); //reset image after adding
        }
    };

    const toggleComplete = (id) => {
        setTodo(todo.map(item =>
            item.id === id ? { ...item, completed: !item.completed } : item
        ));
    };

    const deleteTodo = (id) => {
        setTodo(todo.filter(e => e.id !== id));
    };

    // const handleImageChange = (e) => {
    //     const file = e.target.files[0];
    //     if (file) {
    //         setImage(URL.createObjectURL(file)); //create a local previous url for the image
    //     }
    // }

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(URL.createObjectURL(file)); // Create a local preview URL
        }
    };

    const totalTodo = todo.length;
    const completedTodo = todo.filter(t => t.completed).length;
    const percentageTodo = totalTodo > 0 ? Math.round((completedTodo / totalTodo) * 100) : 0;


    return (
        // <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-purple-200 p-4">
        //     <div className="w-full max-w-md bg-white rounded-xl shadow-md p-6 space-y-4">
        //         <h2 className="text-2xl font-bold text-center text-blue-700">🌟 Todo List</h2>

        //         <div className="flex space-x-2">
        //             <input
        //                 type="text"
        //                 value={input} required
        //                 onChange={(e) => setInput(e.target.value)}
        //                 onKeyDown={(e) => e.key === 'Enter' && addToDo()}
        //                 placeholder="Add new todo..."
        //                 className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        //             />

        //             <input type='file'
        //                 onChange={handleImageChange}
        //                 accept='image/*'
        //                 className='hidden text-sm text-gray-600'
        //             />
        //             {image && (
        //                 <img src={image} alt='preview' className='w-24 h-24 object-cover rounded-md' />
        //             )}

        //             <button
        //                 onClick={addToDo}
        //                 className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
        //             >
        //                 Add
        //             </button>
        //         </div>

        //         <ul className="space-y-2">

        //             {todo.map(e => (
        //                 <li
        //                     key={e.id}
        //                     className="flex items-center justify-between bg-gray-50 p-3 rounded-lg shadow-sm hover:shadow-md transition"
        //                 >
        //                     <div className="flex items-center space-x-2">
        //                         <input
        //                             type="checkbox"
        //                             checked={e.completed}
        //                             onChange={() => toggleComplete(e.id)}
        //                             className="h-5 w-5 text-blue-600"
        //                         />
        //                         <span className={`text-lg ${e.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
        //                             {e.text}
        //                         </span>
        //                     </div>

        //                     {/* {e.image && (
        //                         <img 
        //                         src={e.image} alt='todo' 
        //                         className="mt-2 w-full max-h-48 object-contain rounded-md"
        //                         // className='w-16 h-16 object-cover rounded-md ml-2'
        //                     />)} */}


        //                     {e.image && (
        //                         <img
        //                             src={e.image}
        //                             alt="todo"
        //                             className="mt-2 w-full max-h-48 object-contain rounded-md"
        //                         />
        //                     )}

        //                     <button
        //                         onClick={() => deleteTodo(e.id)}
        //                         className="text-red-500 hover:text-white border border-red-500 px-2 py-1 rounded-md hover:bg-red-500 transition"
        //                     >
        //                         Delete
        //                     </button>
        //                 </li>
        //             ))}

        //             {/* whole task is completed when user click on anywhre on task */}
        //             {/* {todo.map(e => (
        //                 <li
        //                     key={e.id}
        //                     className={`flex flex-col bg-gray-50 p-3 rounded-lg shadow-sm hover:shadow-md transition cursor-pointer`}
        //                     onClick={() => toggleComplete(e.id)} // 👈 Clicking anywhere on the card toggles complete
        //                 >
        //                     <div className="flex items-center space-x-2">
        //                         <input
        //                             type="checkbox"
        //                             checked={e.completed}
        //                             readOnly
        //                             className="h-5 w-5 text-blue-600 " // 👈 Prevent direct checkbox click override
        //                         />
        //                         <span className={`text-lg ${e.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
        //                             {e.text}
        //                         </span>
        //                     </div>

        //                     {e.image && (
        //                         <img
        //                             src={e.image}
        //                             alt="todo"
        //                             className="mt-2 w-full max-h-48 object-contain rounded-md pointer-events-none"
        //                         />
        //                     )}

        //                     <button
        //                         onClick={(event) => {
        //                             event.stopPropagation(); // 👈 Prevent parent onClick from triggering
        //                             deleteTodo(e.id);
        //                         }}
        //                         className="mt-2 self-end text-red-500 hover:text-white border border-red-500 px-2 py-1 rounded-md hover:bg-red-500 transition"
        //                     >
        //                         Delete
        //                     </button>
        //                 </li>
        //             ))} */}

        //         </ul>
        //     </div>
        // </div>


        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-purple-200 p-4">
            <div className="w-full max-w-md bg-white rounded-xl shadow-md p-6 space-y-4">
                <h2 className="text-2xl font-bold text-center text-blue-700">📋 Todo List with Image</h2>

                <div className="flex flex-col gap-2">
                    {/* <div className="flex flex-col gap-2"> */}
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addToDo()}
                        placeholder="Add new todo..."
                        className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />

                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="text-sm text-gray-600"
                    />

                    {image && (
                        <img src={image} alt="preview" className="w-24 h-24 object-cover rounded-md" />
                    )}

                    <button
                        onClick={addToDo}
                        className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
                    >
                        Add Todo
                    </button>
                </div>

                <ul className="space-y-2">
                    {todo.map(e => (
                        <li
                            key={e.id}
                            className="flex flex-col bg-gray-50 p-3 rounded-lg shadow-sm hover:shadow-md transition"
                        >
                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    checked={e.completed}
                                    onChange={() => toggleComplete(e.id)}
                                    className="h-5 w-5 text-blue-600"
                                />
                                <span className={`text-lg ${e.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                                    {e.text}
                                </span>
                            </div>

                            {e.image && (
                                <img
                                    src={e.image}
                                    alt="todo"
                                    className="mt-2 w-full max-h-48 object-contain rounded-md"
                                />
                            )}

                            <button
                                onClick={() => deleteTodo(e.id)}
                                className="mt-2 self-end text-red-500 hover:text-white border border-red-500 px-2 py-1 rounded-md hover:bg-red-500 transition"
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
                
                    {/* Progress Bar */}
                {totalTodo > 0 && (
                    <div className='w-full'>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-gray-700">Progress</span>
                            <span className="text-sm text-gray-600">{percentageTodo}% Completed</span>
                        </div>

                        <div className="w-full bg-gray-200 rounded-full h-4">
                            <div
                                className="bg-green-500 h-4 rounded-full transition-all duration-500"
                                style={{ width: `${percentageTodo}%` }}
                            ></div>
                        </div>
                    {/* </div> */}

                    </div>
                )}
        </div>
        </div >

    );
}

export default TodoList;
