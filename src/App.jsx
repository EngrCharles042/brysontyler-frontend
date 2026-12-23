import { lazy } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";

// Layouts — eager (shared chrome, stay mounted across nav)
import AuthLayout from "@/layouts/AuthLayout";
import AdminLayout from "@/layouts/AdminLayout";
import DashboardLayout from "@/layouts/DashboardLayout";
import DashboardSettingsLayout from "@/layouts/DashboardSettingsLayout";
import ProfileLayout from "@/layouts/ProfileLayout";

// Guards — eager (tiny, used everywhere)
import ProtectedRoute from "@/guards/ProtectedRoute";
import AuthRoute from "@/guards/AuthRoute";
import { useAuthStore } from "@/store/useAuthStore";
import { useEffect } from "react";
import AgeGate from "@/components/AgeGate";
import InstallPrompt from "@/components/InstallPrompt";
import EnablePushPrompt from "@/components/EnablePushPrompt";
import BottomNav from "@/components/BottomNav";

// Public pages
const HomePage = lazy(() => import("@/pages/home"));
const CreatorsPage = lazy(() => import("@/pages/creators"));
const SearchPage = lazy(() => import("@/pages/search"));
const AllStreamsPage = lazy(() => import("@/pages/all-streams"));
const LivePage = lazy(() => import("@/pages/live"));
const OnboardingPage = lazy(() => import("@/pages/onboarding"));
const PublicProfilePage = lazy(() => import("./pages/PublicProfilePage"));
const NotificationsPage = lazy(() => import("./pages/notifications"));
const MaintenancePage = lazy(() => import("@/pages/maintenance"));

// Auth-group pages
const LoginPage = lazy(() => import("@/pages/login"));
const SignupPage = lazy(() => import("@/pages/signup"));
const ForgotPasswordPage = lazy(() => import("@/pages/forgot-password"));
const VerifyEmailPage = lazy(() => import("@/pages/verify-email"));
const ResetPasswordPage = lazy(() => import("@/pages/reset-password"));
const KycPage = lazy(() => import("@/pages/Kyc"));
const KycCompletePage = lazy(() => import("@/pages/KycComplete"));
const CoverImagePage = lazy(() => import("@/pages/CoverImage"));
const ProfileImagePage = lazy(() => import("@/pages/ProfileImage"));
const CreatorPendingPage = lazy(() => import("@/pages/CreatorPending"));
const CreatorProfilePagePage = lazy(() => import("@/pages/CreatorProfilePage"));
const CreatorVerificationPage = lazy(() => import("@/pages/CreatorVerification"));

// Admin pages
const AdminPage = lazy(() => import("@/pages/admin"));
const AdminPayoutsPage = lazy(() => import("@/pages/admin/payouts"));
const AdminPendingCreatorsPage = lazy(() => import("@/pages/admin/pending-creators"));
const AdminCreatorsPage = lazy(() => import("@/pages/admin/creators"));
const AdminFansPage = lazy(() => import("@/pages/admin/fans"));
const AdminLivePage = lazy(() => import("@/pages/admin/AdminLive"));
const AdminLoginPage = lazy(() => import("@/pages/admin/login"));
const AdminContentReviewPage = lazy(() => import("@/pages/admin/content-review"));
const AdminNotificationsPage = lazy(() => import("@/pages/admin/notifications"));
const AdminSecurityPage = lazy(() => import("@/pages/admin/security"));
const AdminSettingsPage = lazy(() => import("@/pages/admin/settings"));
const AdminGalleryPage = lazy(() => import("@/pages/admin/brand-gallery"));
const AdminMembershipsPage = lazy(() => import("@/pages/admin/memberships"));
const AdminReportsPage = lazy(() => import("@/pages/admin/reports"));
const AdminLiveRoom = lazy(() => import("@/pages/admin/AdminLive/AdminLiveRoom"));
const AdminPaymentsPage = lazy(() => import("@/pages/admin/payments"));

// Dashboard pages
const DashboardPage = lazy(() => import("@/pages/dashboard"));
const DashboardContentPage = lazy(() => import("@/pages/dashboard/content"));
const DashBoardSubscriptionsPage = lazy(() => import("@/pages/dashboard/subscriptions"));
const DashBoardMembershipPage = lazy(() => import("@/pages/dashboard/membership"));
const DashBoardReferralPage = lazy(() => import("@/pages/dashboard/referral"));
const DashboardFeedPage = lazy(() => import("@/pages/dashboard/feed"));
const TermsPage = lazy(() => import("@/pages/legal/terms"));
const PrivacyPage = lazy(() => import("@/pages/legal/privacy"));
const DmcaPage = lazy(() => import("@/pages/legal/dmca"));
const Section2257Page = lazy(() => import("@/pages/legal/section-2257"));
const CommunityGuidelinesPage = lazy(() => import("@/pages/legal/community-guidelines"));
const CookiePolicyPage = lazy(() => import("@/pages/legal/cookies"));
const HelpCenterPage = lazy(() => import("@/pages/help"));
const ContactPage = lazy(() => import("@/pages/contact"));
const DashboardMessagesPage = lazy(() => import("@/pages/dashboard/messages"));
const DashboardSubscribersPage = lazy(() => import("@/pages/dashboard/subscribers"));
const DashboardHistoryPage = lazy(() => import("@/pages/dashboard/history"));
const DashboardAnalyticsPage = lazy(() => import("@/pages/dashboard/analytics"));
const DashboardPayoutsPage = lazy(() => import("@/pages/dashboard/payouts"));
const DashboardStatementsPage = lazy(() => import("@/pages/dashboard/statements"));
const DashboardGalleryPage = lazy(() => import("@/pages/dashboard/gallery"));
const DashboardCollaborationsPage = lazy(() => import("@/pages/dashboard/collaboration"));
const DashBoardWalletPage = lazy(() => import("@/pages/dashboard/wallet/fan"));
const CreatorWalletPage = lazy(() => import("@/pages/dashboard/wallet/creator"));
const DashboardSettingsPage = lazy(() => import("@/pages/dashboard/settings"));
const DashboardSettingsNotificationsPage = lazy(() => import("@/pages/dashboard/settings/notifications"));
const DashboardSettingsSecurityPage = lazy(() => import("@/pages/dashboard/settings/security"));
const DashboardProfilePage = lazy(() => import("@/pages/dashboard/settings/profile"));
const DashboardSettingsSubscriptionPage = lazy(() => import("@/pages/dashboard/settings/subscription"));
const DashboardSettingsIdentityDocsPage = lazy(() => import("@/pages/dashboard/settings/identity-docs"));
const DashboardSettingsPreferencesPage = lazy(() => import("@/pages/dashboard/settings/preferences"));
const DashboardSettingsPaymentMethodPage = lazy(() => import("@/pages/dashboard/settings/payment-method"));
const DashboardLivePage = lazy(() => import("@/pages/dashboard/live/fan"));
const CreatorLivePage = lazy(() => import("@/pages/dashboard/live/creator"));
const LiveRoomPage = lazy(() => import("@/pages/dashboard/live/fan/room"));
const CreatorRoomPage = lazy(() => import("@/pages/dashboard/live/creator/room"));
const PaymentPage = lazy(() => import("./pages/dashboard/payments"));
const BankTransferPaymentPage = lazy(() => import("./pages/dashboard/bankTransferPage"));
const CardPaymentPage = lazy(() => import("./pages/cardPayment"));

// Profile pages
const ProfilePage = lazy(() => import("@/pages/profile"));
const ProfileFollowingPage = lazy(() => import("@/pages/profile/following"));
const ProfileWalletPage = lazy(() => import("@/pages/profile/wallet"));

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <div className="text-6xl font-black tracking-tight text-yellow-500">404</div>
      <p className="text-zinc-400">This page doesn&apos;t exist.</p>
      <Link
        to="/"
        className="rounded-xl bg-yellow-500 px-6 py-3 text-sm font-bold text-black transition hover:bg-yellow-400"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const auth = useAuthStore();

  useEffect(() => {
    console.log("ROUTE CHANGED:", location.pathname);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname]);
  return (
    <>
    <AgeGate />
    <InstallPrompt />
    <EnablePushPrompt />
    <Routes>
      {/* <Route path="/" element={<Landing />} /> */}
      <Route path="/" element={<HomePage />} />
      <Route path="/creators" element={<CreatorsPage />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/all-streams" element={<AllStreamsPage />} />
      <Route path="/live/:id" element={<LivePage />} />
      <Route path="/onboarding" element={<OnboardingPage />} />
<Route path="/profile/:username" element={<PublicProfilePage />} />

      <Route path="/terms" element={<TermsPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/dmca" element={<DmcaPage />} />
      <Route path="/2257" element={<Section2257Page />} />
      <Route path="/community-guidelines" element={<CommunityGuidelinesPage />} />
      <Route path="/cookies" element={<CookiePolicyPage />} />
      <Route path="/help" element={<HelpCenterPage />} />
      <Route path="/contact" element={<ContactPage />} />

      {/* ---------- Auth group (AuthLayout) ---------- */}
      <Route element={<AuthLayout />}>
        {/* Redirect to / if already signed in */}
        <Route element={<AuthRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/verify-email" element={<VerifyEmailPage />} />
        </Route>

        {/* Reachable regardless of auth state (onboarding / reset flows) */}
        <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
        <Route path="/Kyc" element={<KycPage />} />
<Route
  path="/kyc-complete"
  element={<KycCompletePage />}
/>        <Route path="/CoverImage" element={<CoverImagePage />} />
        <Route path="/ProfileImage" element={<ProfileImagePage />} />
        <Route path="/CreatorPending" element={<CreatorPendingPage />} />
        <Route path="/CreatorProfilePage" element={<CreatorProfilePagePage />} />
        <Route path="/CreatorVerification" element={<CreatorVerificationPage />} />
      </Route>
          <Route path="/adminlogin" element={<AdminLoginPage />} />

      {/* ---------- Admin (protected) ---------- */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminPage />} />
          <Route path="payouts" element={<AdminPayoutsPage />} />
          <Route path="payments" element={<AdminPaymentsPage />} />
          <Route path="pending-creators" element={<AdminPendingCreatorsPage />} />
          <Route path="content-approval" element={<AdminContentReviewPage />} />
          <Route path="notifications" element={<AdminNotificationsPage />} />
          <Route path="creators" element={<AdminCreatorsPage />} />
          <Route path="fans" element={<AdminFansPage />} />
<Route path="live" element={<AdminLivePage />} />
<Route
  path="live/room/:id"
  element={<AdminLiveRoom />}
/>          <Route path="gallery" element={<AdminGalleryPage />} />
          <Route path="memberships" element={<AdminMembershipsPage />} />
          <Route path="reports" element={<AdminReportsPage />} />
          <Route path="security" element={<AdminSecurityPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
        </Route>
      </Route>

      {/* ---------- Dashboard (protected) ---------- */}
     <Route element={<ProtectedRoute />}>
  <Route path="/dashboard" element={<DashboardLayout />}>
    <Route index element={<DashboardPage />} />
    <Route path="content" element={<DashboardContentPage />} />
    <Route path="messages" element={<DashboardMessagesPage />} />
    <Route path="subscribers" element={<DashboardSubscribersPage />} />
    <Route path="subscriptions" element={<DashBoardSubscriptionsPage />} />
    <Route path="membership" element={<DashBoardMembershipPage />} />
    <Route path="referral" element={<DashBoardReferralPage />} />
    <Route path="feed" element={<DashboardFeedPage />} />
    <Route path="analytics" element={<DashboardAnalyticsPage />} />
    <Route path="payouts" element={<DashboardPayoutsPage />} />
    <Route path="statements" element={<DashboardStatementsPage />} />
    <Route path="notifications" element={<NotificationsPage />} />
  <Route
 path="payment/:paymentId"  element={<PaymentPage />}/>
 <Route
    path="payment/card/:paymentId"
    element={<CardPaymentPage />}
/>

<Route
    path="payment/bank/:paymentId"
    element={<BankTransferPaymentPage />}
/>

    <Route path="gallery" element={<DashboardGalleryPage />} />
    <Route path="collaborations" element={<DashboardCollaborationsPage />} />
    {/* <Route path="wallet" element={<DashBoardWalletPage />} /> */}
    <Route
  path="wallet"
  element={
    auth.user?.role === "creator"
      ? <CreatorWalletPage />
      : <DashBoardWalletPage />
  }
/>
    <Route path="history" element={<DashboardHistoryPage />} />
    {/* <Route path="live" element={<DashboardLivePage />} />
<Route  path="live/:id" element={<LiveRoomPage />}/> */}
<Route
  path="live"
  element={
    auth.user?.role === "creator"
      ? <CreatorLivePage />
      : <DashboardLivePage />
  }
/>

<Route
  path="live/:id"
  element={
    auth.user?.role === "creator"
      ? <CreatorRoomPage />
      : <LiveRoomPage />
  }
/>
    <Route path="settings" element={<DashboardSettingsLayout />}>
      <Route index element={<DashboardSettingsPage />} />
      <Route path="notifications" element={<DashboardSettingsNotificationsPage />} />
      <Route path="security" element={<DashboardSettingsSecurityPage />} />
      <Route path="profile" element={<DashboardProfilePage />} />
      <Route path="subscription" element={<DashboardSettingsSubscriptionPage />} />
      <Route path="identity-docs" element={<DashboardSettingsIdentityDocsPage />} />
      <Route path="payment-methods" element={<DashboardSettingsPaymentMethodPage />} />
      <Route path="preferences" element={<DashboardSettingsPreferencesPage />} />
    </Route>
  </Route>
</Route>

      {/* ---------- Profile (ProfileLayout, public like the original) ---------- */}
      <Route path="/profile" element={<ProfileLayout />}>
        <Route index element={<ProfilePage />} />
        <Route path="following" element={<ProfileFollowingPage />} />
        <Route path="wallet" element={<ProfileWalletPage />} />
      </Route>

      {/* ---------- Maintenance ---------- */}
      <Route path="/maintenance" element={<MaintenancePage />} />

      {/* ---------- Catch-all ---------- */}
      <Route path="*" element={<NotFound />} />
    </Routes>
    <BottomNav />
    </>
  );
}
