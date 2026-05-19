import { useState } from "react";

function NewTodo({onAddTodo}){

    const [text, setText] = useState([]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!text.trim()) return;
        console.log("Submitting task: ", text )

        onAddTodo(text);
        setText("");
    };

    return (
        <div className="flex flex-col items-center">
            <form onSubmit={handleSubmit} className="flex items-center gap-3 w-full max-w-md px-4 mt-6">
                <label htmlFor="newTodo" className="sr-only">New Todo</label>
                
                <input 
                    type="text" 
                    id="newTodo" 
                    placeholder="New Task?..." 
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="bg-slate-700 text-white placeholder-slate-400 py-3 px-4 flex-1 rounded-xl border border-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm" 
                />
                
                <button 
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                    Add
                </button>
            </form>
        </div>
    )
}

export default NewTodo;