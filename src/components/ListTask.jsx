// Import Redux selector hook
import { useSelector } from "react-redux";

// Import Task component
import { Task } from "./Task";

export function ListTask() {

    // Get tasks and filter from Redux state
    const { tasks, filter } = useSelector(
        (state) => state.tasks
    );

    // Filter tasks
    const filteredTasks = tasks.filter((task) => {

        // Show completed tasks
        if (filter === "done") {
            return task.isDone;
        }

        // Show incomplete tasks
        if (filter === "notDone") {
            return !task.isDone;
        }

        // Show all tasks
        return true;
    });

    return (

        // Tasks container
        <div className="space-y-4">

            {/* Conditional rendering */}
            {filteredTasks.length > 0 ? (

                // Display tasks
                filteredTasks.map((task) => (
                    <Task
                        key={task.id}
                        task={task}
                    />
                ))

            ) : (

                // Empty state
                <p className="text-gray-400">
                    No tasks found.
                </p>
            )}
        </div>
    );
}