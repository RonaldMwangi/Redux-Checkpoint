// Import Redux hooks
import { useDispatch, useSelector } from "react-redux";

// Import filter action
import { setFilter } from "../redux/taskSlice";

export function Filter() {

    // Initialize dispatch
    const dispatch = useDispatch();

    // Get current filter from Redux state
    const filter = useSelector(
        (state) => state.tasks.filter
    );

    return (

        // Filter buttons container
        <div className="flex gap-3 mb-6">

            {/* All tasks button */}
            <button
                onClick={() => dispatch(setFilter("all"))}
                className={`px-4 py-2 rounded-lg ${
                    filter === "all"
                        ? "bg-blue-600"
                        : "bg-gray-700"
                }`}
            >
                All
            </button>

            {/* Done tasks button */}
            <button
                onClick={() => dispatch(setFilter("done"))}
                className={`px-4 py-2 rounded-lg ${
                    filter === "done"
                        ? "bg-green-600"
                        : "bg-gray-700"
                }`}
            >
                Done
            </button>

            {/* Not done tasks button */}
            <button
                onClick={() => dispatch(setFilter("notDone"))}
                className={`px-4 py-2 rounded-lg ${
                    filter === "notDone"
                        ? "bg-red-600"
                        : "bg-gray-700"
                }`}
            >
                Not Done
            </button>
        </div>
    );
}