import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import MarketsPage from './pages/MarketsPage';
import TeamsPage from './pages/TeamsPage';
import PredictionsPage from './pages/PredictionsPage';
import { usePredictions } from './hooks/usePredictions';

export default function App() {
  const { predictions, coins, placePrediction, removePrediction } = usePredictions();

  return (
    <BrowserRouter>
      <Layout coins={coins} predictionCount={predictions.length}>
        <Routes>
          <Route path="/"            element={<HomePage predictions={predictions} />} />
          <Route path="/markets"     element={<MarketsPage predictions={predictions} coins={coins} onPlacePrediction={placePrediction} />} />
          <Route path="/teams"       element={<TeamsPage />} />
          <Route path="/predictions" element={<PredictionsPage predictions={predictions} coins={coins} onRemove={removePrediction} />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
