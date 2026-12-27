import { Navigate, Route, Routes, useParams } from "react-router-dom";
import { AnalyticsTracker } from "./components/AnalyticsTracker";
import { Layout } from "./components/Layout";
import { CalendarPage } from "./pages/CalendarPage";
import { DataPage } from "./pages/DataPage";
import { DiaryDetailPage, DiaryListPage } from "./pages/DiaryPages";
import { KakuteiPage } from "./pages/KakuteiPage";
import { ListPage } from "./pages/ListPage";
import { MapsPage } from "./pages/MapsPage";
import { ShopDetailPage, ShopListPage } from "./pages/ShopPages";
import { StaffPage } from "./pages/StaffPage";
import { ListDatePage, TodayPage } from "./pages/TodayPage";

function ListDateRoute() {
  const { date = "" } = useParams();
  return <ListDatePage date={date} />;
}

export function App() {
  return (
    <>
      <AnalyticsTracker />
      <Routes>
        <Route path="/staff" element={<StaffPage />} />
        <Route element={<Layout />}>
          <Route path="/" element={<TodayPage />} />
          <Route path="/list" element={<ListPage />} />
          <Route path="/list/:date" element={<ListDateRoute />} />
          <Route path="/shop" element={<ShopListPage />} />
          <Route path="/shop/myhome" element={<ShopListPage myhomeOnly />} />
          <Route path="/shop/:id" element={<ShopDetailPage />} />
          <Route path="/diary" element={<DiaryListPage />} />
          <Route path="/diary/:slug" element={<DiaryDetailPage />} />
          <Route path="/data" element={<DataPage />} />
          <Route path="/kakutei" element={<KakuteiPage />} />
          <Route path="/kakutei/:month" element={<KakuteiPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/calendar/:month" element={<CalendarPage />} />
          <Route path="/maps" element={<MapsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  );
}
