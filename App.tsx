import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Dashboard from './screens/Dashboard';
import Performance from './screens/Performance';
import { Strength, Running, Abs } from './screens/Workouts';
import Positions from './screens/Positions';
import { Goalkeeper, CenterBack, Fullback, CDM, CentralMid, Winger, Striker } from './screens/Roles';
import { PhilosophyMenu, Tactics, PhilosophyText } from './screens/Philosophy';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="max-w-md mx-auto bg-background-dark min-h-screen relative shadow-2xl overflow-hidden">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          
          {/* Performance Section */}
          <Route path="/performance" element={<Performance />} />
          <Route path="/performance/strength" element={<Strength />} />
          <Route path="/performance/running" element={<Running />} />
          <Route path="/performance/abs" element={<Abs />} />

          {/* Positions Section */}
          <Route path="/positions" element={<Positions />} />
          <Route path="/positions/gk" element={<Goalkeeper />} />
          <Route path="/positions/cb" element={<CenterBack />} />
          <Route path="/positions/fullback" element={<Fullback />} />
          <Route path="/positions/cdm" element={<CDM />} />
          <Route path="/positions/cm" element={<CentralMid />} />
          <Route path="/positions/winger" element={<Winger />} />
          <Route path="/positions/striker" element={<Striker />} />

          {/* Philosophy Section */}
          <Route path="/philosophy" element={<PhilosophyMenu />} />
          <Route path="/philosophy/tactics" element={<Tactics />} />
          <Route path="/philosophy/text" element={<PhilosophyText />} />

        </Routes>
      </div>
    </HashRouter>
  );
};

export default App;