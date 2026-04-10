import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import HomePage from "./components/HomePage";
import SearchPage from "./components/SearchPage";
import DetailsPage from "./components/DetailsPage";
import UpdatePage from "./components/UpdatePage";
import SuccessPage from "./components/SuccessPage";
import FailurePage from "./components/FailurePage";
import BlockedPage from "./components/BlockedPage";

import "./styles.css";

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/details" element={<DetailsPage />} />
                <Route path="/update" element={<UpdatePage />} />
                <Route path="/success" element={<SuccessPage />} />
                <Route path="/failure" element={<FailurePage />} />
                <Route path="/blocked" element={<BlockedPage />} />
            </Routes>
        </>
    );
}

export default App;