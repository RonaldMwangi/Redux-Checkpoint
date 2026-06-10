// Import useState hook
import { useState } from "react";

// Import Redux dispatch hook
import { useDispatch } from "react-redux";

// Import actions
import {
    toggleTask,
    editTask,
} from "../redux/taskSlice";

export function Task({ task }) {

    // Redux dispatch
    const dispatch = useDispatch();

    // Editing state
    const [editing, setEditing] = useState(false);

    // Local state for edited text
    const [text, setText] = useState(task.description);

    // Save edited task
    const handleSave = () => {

        // Dispatch edit action
        dispatch(
            editTask({
                id: task.id,
                description: text,
            })
        );

        // Exit editing mode
        setEditing(false);
    };

    return (

        // Task card
        <div className="bg-gray-800 p-4 rounded-xl flex items-center justify-between">

            {/* Left section */}
            <div className="flex items-center gap-3">

                {/* Checkbox */}
                <input
                    type="checkbox"
                    checked={task.isDone}

                    // Toggle task status
                    onChange={() =>
                        dispatch(toggleTask(task.id))
                    }
                />

                {/* Conditional rendering */}
                {editing ? (

                    // Edit input
                    <input
                        value={text}

                        // Update local state
                        onChange={(e) =>
                            setText(e.target.value)
                        }

                        className="px-2 py-1 rounded bg-gray-700 outline-none"
                    />

                ) : (

                    // Task text
                    <p
                        className={`${
                            task.isDone
                                ? "line-through text-gray-400"
                                : ""
                        }`}
                    >
                        {task.description}
                    </p>
                )}
            </div>

            {/* Right section */}
            {editing ? (

                // Save button
                <button
                    onClick={handleSave}
                    className="bg-green-600 px-4 py-1 rounded-lg"
                >
                    Save
                </button>

            ) : (

                // Edit button
                <button
                    onClick={() => setEditing(true)}
                    className="bg-yellow-500 px-4 py-1 rounded-lg"
                >
                    Edit
                </button>
            )}
        </div>
    );
}