
import {BrowserRouter,Routes,Route} from "react-router-dom";

import Navbar from "./components/Navbar";
import ErrorBoundary from "./components/ErrorBoundary";

import Tasks from "./pages/Tasks";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

function App() {
    return (
        <BrowserRouter>
            <ErrorBoundary>
                <Navbar />

                <Routes>
                    <Route path="/" element={<Tasks />} />
                    <Route path="/analytics" element={<Analytics />} />
                    <Route path="/settings" element={<Settings />} />
                </Routes>
            </ErrorBoundary>
        </BrowserRouter>
    );
}

export default App;
