import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import AddJobPage from "./pages/AddJobPage";
import JobListPage from "./pages/JobListPage";
import EditJobPage from "./pages/EditJobPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage/>}/>
        <Route path="/register" element={<RegisterPage/>}/>
        <Route path="/home" element={<HomePage/>}/>
        <Route path="/add-job" element={<AddJobPage/>}/>
        <Route path="/jobs" element={<JobListPage/>}/>
        <Route path="/edit-job/:id" element={<EditJobPage/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;