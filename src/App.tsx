import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AccountType } from './pages/AccountType';
import { StaffLogin } from './pages/StaffLogin';
import { StaffDashboard } from './pages/StaffDashboard';
import { StaffHistory } from './pages/StaffHistory';
import { StaffActivityDetail } from './pages/StaffActivityDetail';
import { StaffProfile } from './pages/StaffProfile';
import { PartnerLogin } from './pages/PartnerLogin';
import { PartnerRegister } from './pages/PartnerRegister';
import { PartnerDashboard } from './pages/PartnerDashboard';
import { PartnerPromos } from './pages/PartnerPromos';
import { UserProfile } from './pages/UserProfile';
import { SettingsDetail } from './pages/SettingsDetail';
import { LegalPage } from './pages/LegalPage';
import { FAQPage } from './pages/FAQPage';
import { ContactPage } from './pages/ContactPage';
import { AddPromo } from './pages/AddPromo';
import { BusinessSubscription } from './pages/BusinessSubscription';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AccountType />} />
        
        {/* Staff Routes */}
        <Route path="/staff/login" element={<StaffLogin />} />
        <Route path="/staff/dash" element={<StaffDashboard />} />
        <Route path="/staff/history" element={<StaffHistory />} />
        <Route path="/staff/activity/:id" element={<StaffActivityDetail />} />
        <Route path="/staff/profile" element={<StaffProfile />} />
        
        {/* Partner Routes */}
        <Route path="/partner/login" element={<PartnerLogin />} />
        <Route path="/partner/register" element={<PartnerRegister />} />
        <Route path="/partner/dash" element={<PartnerDashboard />} />
        <Route path="/partner/promos" element={<PartnerPromos />} />
        <Route path="/partner/promo/new" element={<AddPromo />} />
        <Route path="/partner/subscription" element={<BusinessSubscription />} />
        
        {/* Shared/User Routes */}
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/settings/:type" element={<SettingsDetail />} />
        <Route path="/legal/:type" element={<LegalPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/contact" element={<ContactPage />} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
