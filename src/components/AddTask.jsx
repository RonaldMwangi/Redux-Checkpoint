// Import useState hook
import { useState } from "react";

// Import Redux dispatch hook
import { useDispatch } from "react-redux";

// Import addTask action
import { addTask } from "../redux/taskSlice";

export function AddTask() {

    // Local state for input field
    const [text, setText] = useState("");

    // Initialize Redux dispatch
    const dispatch = useDispatch();

    // Function to add task
    const handleAdd = () => {

        // Prevent empty tasks
        if (!text.trim()) return;

        // Dispatch addTask action
        dispatch(addTask(text));

        // Clear input after adding
        setText("");
    };

    return (

        // Container
        <div className="flex gap-3 mb-6">

            {/* Task input */}
            <input
                type="text"
                placeholder="Add a task..."
                value={text}

                // Update state on typing
                onChange={(e) => setText(e.target.value)}

                className="flex-1 px-4 py-3 rounded-xl bg-gray-800 text-white outline-none"
            />

            {/* Add button */}
            <button
                onClick={handleAdd}
                className="bg-blue-600 hover:bg-blue-700 px-5 rounded-xl font-semibold"
            >
                Add
            </button>
        </div>
    );
}