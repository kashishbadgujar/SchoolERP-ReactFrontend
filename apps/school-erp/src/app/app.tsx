import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '../screens/home/Home';
import Dashboard from '../screens/dashboard/Dashboard';
import Students from '../screens/students/Students';
import Subjects from '../screens/subjects/Subjects';
import AppLayout from '../layout/AppLayout';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/subjects" element={<Subjects />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
