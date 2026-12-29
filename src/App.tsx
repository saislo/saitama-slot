import { lazy, Suspense, type ReactNode } from "react";
import { Navigate, Route, Routes, useParams } from "react-router-dom";
import { AnalyticsTracker } from "./components/AnalyticsTracker";
import { Layout } from "./components/Layout";
import { ListDatePage, TodayPage } from "./pages/TodayPage";

const CalendarPage = lazy(() => import("./pages/CalendarPage").then((m) => ({ default: m.CalendarPage })));
const DataPage = lazy(() => import("./pages/DataPage").then((m) => ({ default: m.DataPage })));
const DiaryDetailPage = lazy(() => import("./pages/DiaryPages").then((m) => ({ default: m.DiaryDetailPage })));
const DiaryListPage = lazy(() => import("./pages/DiaryPages").then((m) => ({ default: m.DiaryListPage })));
const ContactPage = lazy(() => import("./pages/ContactPage").then((m) => ({ default: m.ContactPage })));
const KakuteiPage = lazy(() => import("./pages/KakuteiPage").then((m) => ({ default: m.KakuteiPage })));
const ListPage = lazy(() => import("./pages/ListPage").then((m) => ({ default: m.ListPage })));
const MapsPage = lazy(() => import("./pages/MapsPage").then((m) => ({ default: m.MapsPage })));
const ShopDetailPage = lazy(() => import("./pages/ShopDetailPage").then((m) => ({ default: m.ShopDetailPage })));
const ShopListPage = lazy(() => import("./pages/ShopListPage").then((m) => ({ default: m.ShopListPage })));
const StaffPage = lazy(() => import("./pages/StaffPage").then((m) => ({ default: m.StaffPage })));

function ListDateRoute() {
  const { date = "" } = useParams();
  return <ListDatePage date={date} />;
}

function PageFallback() {
  return (
    <div className="wrap">
      <p className="empty">読み込み中…</p>
    </div>
  );
}

function LazyPage({ children }: { children: ReactNode }) {
  return <Suspense fallback={<PageFallback />}>{children}</Suspense>;
}

function MyhomeShopList() {
  return <ShopListPage myhomeOnly />;
}

export function App() {
  return (
    <>
      <AnalyticsTracker />
      <Routes>
        <Route
          path="/staff"
          element={
            <LazyPage>
              <StaffPage />
            </LazyPage>
          }
        />
        <Route element={<Layout />}>
          <Route path="/" element={<TodayPage />} />
          <Route
            path="/list"
            element={
              <LazyPage>
                <ListPage />
              </LazyPage>
            }
          />
          <Route path="/list/:date" element={<ListDateRoute />} />
          <Route
            path="/shop"
            element={
              <LazyPage>
                <ShopListPage />
              </LazyPage>
            }
          />
          <Route
            path="/shop/myhome"
            element={
              <LazyPage>
                <MyhomeShopList />
              </LazyPage>
            }
          />
          <Route
            path="/shop/:id"
            element={
              <LazyPage>
                <ShopDetailPage />
              </LazyPage>
            }
          />
          <Route
            path="/diary"
            element={
              <LazyPage>
                <DiaryListPage />
              </LazyPage>
            }
          />
          <Route
            path="/diary/:slug"
            element={
              <LazyPage>
                <DiaryDetailPage />
              </LazyPage>
            }
          />
          <Route
            path="/data"
            element={
              <LazyPage>
                <DataPage />
              </LazyPage>
            }
          />
          <Route
            path="/kakutei"
            element={
              <LazyPage>
                <KakuteiPage />
              </LazyPage>
            }
          />
          <Route
            path="/kakutei/:month"
            element={
              <LazyPage>
                <KakuteiPage />
              </LazyPage>
            }
          />
          <Route
            path="/calendar"
            element={
              <LazyPage>
                <CalendarPage />
              </LazyPage>
            }
          />
          <Route
            path="/calendar/:month"
            element={
              <LazyPage>
                <CalendarPage />
              </LazyPage>
            }
          />
          <Route
            path="/maps"
            element={
              <LazyPage>
                <MapsPage />
              </LazyPage>
            }
          />
          <Route
            path="/contact"
            element={
              <LazyPage>
                <ContactPage />
              </LazyPage>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  );
}
