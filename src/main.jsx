// Import React
import React from "react";

// Import React DOM
import ReactDOM from "react-dom/client";

// Import Redux Provider
import { Provider } from "react-redux";

// Import Redux store
import { store } from "./redux/store";

// Import App component
import App from "./App";


// Render React app
ReactDOM.createRoot(document.getElementById("root")).render(

    // Strict mode helps detect problems
    <React.StrictMode>

        {/* Provide Redux store to entire app */}
        <Provider store={store}>

            {/* Main app */}
            <App />

        </Provider>

    </React.StrictMode>
);