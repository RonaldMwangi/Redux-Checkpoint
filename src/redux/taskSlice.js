// Import Redux Toolkit slice creator
import { createSlice } from "@reduxjs/toolkit";

// Initial global state
const initialState = {

    // Task list
    tasks: [

        // Default task 1
        {
            id: 1,
            description: "Learn Redux Toolkit",
            isDone: false,
        },

        // Default task 2
        {
            id: 2,
            description: "Build Todo App",
            isDone: true,
        },
    ],

    // Filter state
    // Possible values:
    // all | done | notDone
    filter: "all",
};

// Create Redux slice
const taskSlice = createSlice({

    // Slice name
    name: "tasks",

    // Initial state
    initialState,

    // Reducer functions
    reducers: {

        // Add new task
        addTask: (state, action) => {

            // Push new task into array
            state.tasks.push({

                // Generate unique ID
                id: Date.now(),

                // Task description from payload
                description: action.payload,

                // Default task status
                isDone: false,
            });
        },

        // Toggle task completion
        toggleTask: (state, action) => {

            // Find task using ID
            const task = state.tasks.find(
                (task) => task.id === action.payload
            );

            // If task exists
            if (task) {

                // Reverse task status
                task.isDone = !task.isDone;
            }
        },

        // Edit existing task
        editTask: (state, action) => {

            // Destructure payload
            const { id, description } = action.payload;

            // Find task
            const task = state.tasks.find(
                (task) => task.id === id
            );

            // Update description
            if (task) {
                task.description = description;
            }
        },

        // Change filter state
        setFilter: (state, action) => {

            // Update filter value
            state.filter = action.payload;
        },
    },
});

// Export actions
export const {
    addTask,
    toggleTask,
    editTask,
    setFilter,
} = taskSlice.actions;

// Export reducer
export default taskSlice.reducer;