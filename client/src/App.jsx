import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import AuthPage from './pages/AuthPage.jsx';
import InteriorHomePage from './pages/InteriorHomePage.jsx';
import DesignCatalogPage from './pages/DesignCatalogPage.jsx';
import HowItWorksPage from './pages/HowItWorksPage.jsx';
import BookConsultationPage from './pages/BookConsultationPage.jsx';
import HomeEstimateWizardPage from './pages/HomeEstimateWizardPage.jsx';
import KitchenEstimateWizardPage from './pages/KitchenEstimateWizardPage.jsx';
import GardeningHomePage from './pages/GardeningHomePage.jsx';
import LawnGrassPage from './pages/LawnGrassPage.jsx';
import PlantsGuidePage from './pages/PlantsGuidePage.jsx';
import GardenTipsPage from './pages/GardenTipsPage.jsx';
import NurseryFinderPage from './pages/NurseryFinderPage.jsx';
import PlantMarketplacePage from './pages/PlantMarketplacePage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />

              <Route path="/interior" element={<InteriorHomePage />} />
              <Route path="/interior/catalog" element={<DesignCatalogPage />} />
              <Route path="/interior/how-it-works" element={<HowItWorksPage />} />
              <Route path="/interior/book" element={<BookConsultationPage />} />
              <Route path="/interior/estimate" element={<HomeEstimateWizardPage />} />
              <Route path="/interior/kitchen-estimate" element={<KitchenEstimateWizardPage />} />

              <Route path="/gardening" element={<GardeningHomePage />} />
              <Route path="/gardening/lawn" element={<LawnGrassPage />} />
              <Route path="/gardening/plants" element={<PlantsGuidePage />} />
              <Route path="/gardening/tips" element={<GardenTipsPage />} />
              <Route path="/gardening/nurseries" element={<NurseryFinderPage />} />
              <Route path="/gardening/marketplace" element={<PlantMarketplacePage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
