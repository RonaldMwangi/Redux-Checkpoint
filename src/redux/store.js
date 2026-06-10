// Import Redux Toolkit store creator
import { configureStore } from "@reduxjs/toolkit";

// Import reducer from task slice
import taskReducer from "./taskSlice";

// Create Redux store
export const store = configureStore({

    // Register reducers here
    reducer: {

        // tasks will be the state name
        tasks: taskReducer,
    },
});