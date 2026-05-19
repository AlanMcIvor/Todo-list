import { TiTick } from "react-icons/ti";
import { MdDelete } from "react-icons/md";


function TodoList({ todos, onDelete, onToggleComplete }) {


    return (
        <div className="flex flex-col items-center mt-6">
            <ul className="w-full max-w-md px-4">
                {todos.map(todo => {
                    return (
                        <li
                            key={todo.id}
                            className="flex items-center justify-between border-2 px-4 py-3 my-2 rounded-xl border-slate-200 bg-white shadow-sm"
                        >
                            <span className={`text-slate-700 ${todo.complete ? 'line-through' : ''}`}>
    {todo.text}
</span>
                            <span className="flex items-center gap-3">
                                <TiTick

                                    size={24}
                                    onClick={() => onToggleComplete(todo.id)}
                                    className="cursor-pointer text-emerald-500 hover:text-emerald-600 transition-colors"
                                />
                                <MdDelete
                                    size={24}
                                    onClick={() => onDelete(todo.id)}
                                    className="cursor-pointer text-rose-500 hover:text-rose-600 transition-colors"
                                />
                            </span>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

export default TodoList;