import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import PatternSelect from '../pages/PatternSelect';
import Exam from '../pages/Exam';
import Result from '../pages/Result';
import Statistics from '../pages/Statistics';

const basename = import.meta.env.MODE === 'production' ? '/color-coordination-test' : '';

export default function AppRouter() {
  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/grade/:grade" element={<PatternSelect />} />
        <Route path="/exam/:grade/:patternId" element={<Exam />} />
        <Route path="/result/:sessionId" element={<Result />} />
        <Route path="/statistics" element={<Statistics />} />
      </Routes>
    </BrowserRouter>
  );
}
