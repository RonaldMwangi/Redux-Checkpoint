// Import components
import { AddTask } from "./components/AddTask";
import { Filter } from "./components/Filter";
import { ListTask } from "./components/ListTask";

function App() {

    return (

        // Main container
        <div className="min-h-screen bg-gray-950 text-white p-6">

            {/* Centered content */}
            <div className="max-w-2xl mx-auto">

                {/* App title */}
                <h1 className="text-4xl font-bold mb-8 text-center">
                    📝 Redux Todo App
                </h1>

                {/* Add task component */}
                <AddTask />

                {/* Filter buttons */}
                <Filter />

                {/* Task list */}
                <ListTask />
            </div>
        </div>
    );
}

export default App;