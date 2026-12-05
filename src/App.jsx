
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";
import ScrollToTop from "./components/common/ScrollToTop";

// Lazy-loaded pages
const Home = lazy(() => import("./pages/Home"));
const Destinations = lazy(() => import("./pages/Destinations"));
const DestinationDetails = lazy(
  () => import("./pages/DestinationDetails")
);
const Experiences = lazy(() => import("./pages/Experiences"));
const Packages = lazy(() => import("./pages/Packages"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const PlanYourTrip = lazy(() => import("./pages/PlanYourTrip"));
const FAQ = lazy(() => import("./pages/FAQ"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsConditions = lazy(() => import("./pages/TermsConditions"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  return (
    <>
      <ScrollToTop />

      <Suspense fallback={null}>
        <Routes>
          <Route element={<MainLayout />}>
            {/* Main pages */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            {/* Destinations */}
            <Route
              path="/destinations"
              element={<Destinations />}
            />

            <Route
              path="/destinations/:slug"
              element={<DestinationDetails />}
            />

            {/* Experiences */}
            <Route
              path="/experiences"
              element={<Experiences />}
            />

            {/* Packages */}
            <Route
              path="/packages"
              element={<Packages />}
            />

            {/* Travel enquiry */}
            <Route
              path="/plan-your-trip"
              element={<PlanYourTrip />}
            />

            {/* Information pages */}
            <Route
              path="/faq"
              element={<FAQ />}
            />

            <Route
              path="/privacy-policy"
              element={<PrivacyPolicy />}
            />

            <Route
              path="/terms-and-conditions"
              element={<TermsConditions />}
            />

            {/* 404 */}
            <Route
              path="*"
              element={<NotFound />}
            />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
