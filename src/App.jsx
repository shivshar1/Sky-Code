import Header from './assets/component/shared/Header.jsx';
import { Routes, Route } from 'react-router-dom';

import StudentList from './assets/pages/StudentList.jsx';
import StudentForm from './assets/pages/StudentForm.jsx';
import Home from './assets/pages/homeComponent.jsx'; 
import WeatherDashboard from './assets/pages/weatherDashboard.jsx';
function App() {
  return (    
    <>
      <Header />
      <Routes>
        <Route path="/" element={<WeatherDashboard />} />
        <Route path="/student-list" element={<StudentList />} />
        <Route path="/student-form" element={<StudentForm />} />
        <Route path="/weather-dashboard" element={<WeatherDashboard />} />
      </Routes>
    </>
  );
}

export default App;