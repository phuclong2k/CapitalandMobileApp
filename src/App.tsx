import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { LanguageProvider } from './context/LanguageContext';
import './styles/auth.css';

// Auth & Onboarding
import { SplashScreen } from './screens/SplashScreen';
import { BlockedDeviceScreen } from './screens/BlockedDeviceScreen';

// Auth v2 (Modern Asana-inspired Design)
import { WelcomeV2Screen } from './screens/auth-v2/WelcomeV2Screen';
import { VisitorPhoneV2Screen } from './screens/auth-v2/VisitorPhoneV2Screen';
import { VisitorOTPV2Screen } from './screens/auth-v2/VisitorOTPV2Screen';
import { LoginV2Screen } from './screens/auth-v2/LoginV2Screen';
import { LoginOTPV2Screen } from './screens/auth-v2/LoginOTPV2Screen';
import { RegisterEntryV2Screen } from './screens/auth-v2/RegisterEntryV2Screen';
import { RegisterOTPV2Screen } from './screens/auth-v2/RegisterOTPV2Screen';
import { CreatePasswordV2Screen } from './screens/auth-v2/CreatePasswordV2Screen';
import { ForgotPasswordScreen } from './screens/auth-v2/ForgotPasswordScreen';
import { AuthV2ShowcaseScreen } from './screens/AuthV2ShowcaseScreen';

// Visitor Screens
import { VisitorHomeScreen } from './screens/VisitorHomeScreen';
import { ProjectsListScreen } from './screens/ProjectsListScreen';
import { ProjectDetailScreen } from './screens/ProjectDetailScreen';
import { BrochureDownloadScreen } from './screens/BrochureDownloadScreen';
import { RequestConsultationScreen } from './screens/RequestConsultationScreen';
import { ShowroomBookingScreen } from './screens/ShowroomBookingScreen';
import { NewsEventsListScreen } from './screens/NewsEventsListScreen';
import { NewsEventDetailScreen } from './screens/NewsEventDetailScreen';

// Customer Screens
import { CustomerHomeScreen } from './screens/CustomerHomeScreen';
import { MyApartmentsScreen } from './screens/MyApartmentsScreen';
import { ApartmentDetailScreen } from './screens/ApartmentDetailScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { NotificationDetailScreen } from './screens/NotificationDetailScreen';
import { LoyaltyDashboardScreen } from './screens/LoyaltyDashboardScreen';
import { PointsWalletScreen } from './screens/PointsWalletScreen';
import { RewardsMarketplaceScreen } from './screens/RewardsMarketplaceScreen';
import { BrochuresScreen } from './screens/BrochuresScreen';
import { AccountScreen } from './screens/AccountScreen';
import { DesignSystemScreen } from './screens/DesignSystemScreen';
import { AuthDesignSystemScreen } from './screens/AuthDesignSystemScreen';
import { UIRefreshDesignSystemScreen } from './screens/UIRefreshDesignSystemScreen';

// New feature screens
import { ContractsListScreen } from './screens/ContractsListScreen';
import { ContractDetailScreen } from './screens/ContractDetailScreen';
import { HandoverStatusScreen } from './screens/HandoverStatusScreen';
import { HandoverBookingScreen } from './screens/HandoverBookingScreen';
import { EventsListScreen } from './screens/EventsListScreen';
import { EventDetailScreen } from './screens/EventDetailScreen';
import { QRScanScreen } from './screens/QRScanScreen';
import { SurveyFormScreen } from './screens/SurveyFormScreen';
import { ProfileEditScreen } from './screens/ProfileEditScreen';
import { ChangePasswordScreen } from './screens/ChangePasswordScreen';
import { ConstructionUpdatesScreen } from './screens/ConstructionUpdatesScreen';
import { RBFCenterScreen } from './screens/RBFCenterScreen';
import { RBFDetailScreen } from './screens/RBFDetailScreen';
import { KytaAuthScreen } from './screens/KytaAuthScreen';
import { KytaVerifyCodeScreen } from './screens/KytaVerifyCodeScreen';
import { KytaSignCompleteScreen } from './screens/KytaSignCompleteScreen';

// CCCD Verification (KYC) Screens
import { CCCDStep1Screen } from './screens/CCCDStep1Screen';
import { CCCDStep2Screen } from './screens/CCCDStep2Screen';
import { CCCDStep3Screen } from './screens/CCCDStep3Screen';
import { CCCDStep4Screen } from './screens/CCCDStep4Screen';

function AppRouter() {
  const { currentScreen } = useApp();

  const screens: Record<string, React.ReactNode> = {
    // Auth & Onboarding (New Premium Design)
    'splash': <SplashScreen />,
    'blocked-device': <BlockedDeviceScreen />,
    
    // Auth v2 (Asana-inspired) - Modern redesign
    'auth-v2-welcome': <WelcomeV2Screen />,
    'auth-v2-visitor-phone': <VisitorPhoneV2Screen />,
    'auth-v2-visitor-otp': <VisitorOTPV2Screen />,
    'auth-v2-login': <LoginV2Screen />,
    'auth-v2-login-otp': <LoginOTPV2Screen />,
    'auth-v2-register-entry': <RegisterEntryV2Screen />,
    'auth-v2-register-otp': <RegisterOTPV2Screen />,
    'auth-v2-create-password': <CreatePasswordV2Screen />,
    'auth-v2-forgot-password': <ForgotPasswordScreen />,
    'auth-v2-showcase': <AuthV2ShowcaseScreen />,
    
    // Visitor Screens
    'visitor-home': <VisitorHomeScreen />,
    'projects-list': <ProjectsListScreen />,
    'project-detail': <ProjectDetailScreen />,
    'brochure-download': <BrochureDownloadScreen />,
    'request-consultation': <RequestConsultationScreen />,
    'showroom-booking': <ShowroomBookingScreen />,
    'news-events-list': <NewsEventsListScreen />,
    'news-event-detail': <NewsEventDetailScreen />,
    
    // Customer Screens
    'customer-home': <CustomerHomeScreen />,
    'my-apartments': <MyApartmentsScreen />,
    'apartment-detail': <ApartmentDetailScreen />,
    'payment-schedule': <ApartmentDetailScreen />,
    'notifications': <NotificationsScreen />,
    'notification-detail': <NotificationDetailScreen />,
    'loyalty-dashboard': <LoyaltyDashboardScreen />,
    'points-wallet': <PointsWalletScreen />,
    'rewards-marketplace': <RewardsMarketplaceScreen />,
    'brochures': <BrochuresScreen />,
    'account': <AccountScreen />,
    'design-system': <DesignSystemScreen />,
    'auth-design-system': <AuthDesignSystemScreen />,
    'ui-refresh-design-system': <UIRefreshDesignSystemScreen />,
    
    // New feature screens
    'contracts-list': <ContractsListScreen />,
    'contract-detail': <ContractDetailScreen />,
    'handover-status': <HandoverStatusScreen />,
    'handover-booking': <HandoverBookingScreen />,
    'events-list': <EventsListScreen />,
    'event-detail': <EventDetailScreen />,
    'qr-scan': <QRScanScreen />,
    'survey-form': <SurveyFormScreen />,
    'profile-edit': <ProfileEditScreen />,
    'change-password': <ChangePasswordScreen />,
    'construction-updates': <ConstructionUpdatesScreen />,
    'rbf-center': <RBFCenterScreen />,
    'rbf-detail': <RBFDetailScreen />,
    'kyta-auth': <KytaAuthScreen />,
    'kyta-verify-code': <KytaVerifyCodeScreen />,
    'kyta-sign-complete': <KytaSignCompleteScreen />,
    
    // CCCD Verification (KYC) Screens
    'cccd-step-1': <CCCDStep1Screen />,
    'cccd-step-2': <CCCDStep2Screen />,
    'cccd-step-3': <CCCDStep3Screen />,
    'cccd-step-4': <CCCDStep4Screen />,
  };

  return <>{screens[currentScreen] || <SplashScreen />}</>;
}

export default function App() {
  return (
    <AppProvider>
      <LanguageProvider>
        <div className="max-w-lg mx-auto bg-white min-h-screen">
          <AppRouter />
        </div>
      </LanguageProvider>
    </AppProvider>
  );
}