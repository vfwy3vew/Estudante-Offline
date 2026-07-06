import { Route, Routes, BrowserRouter } from 'react-router-dom';

import DashboardAluno from './pages/Aluno/DashboardAluno';
import DashboardProf from './pages/Professor/DashboardProf';
import DashboardAdm from './pages/Adm/DashboardAdm';
import Login from './pages/Login/Login.jsx';
import Register from './pages/Register/Register.jsx';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Login />} />
          <Route path="/dashboard-aluno" element={<DashboardAluno />} />
          <Route path="/dashboard-prof" element={<DashboardProf />} />
          <Route path="/dashboard-adm" element={<DashboardAdm />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;