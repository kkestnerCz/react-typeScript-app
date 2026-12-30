import { ThemeProvider } from "@mui/material/styles";
import { HashRouter, Routes, Route } from "react-router-dom";

// pages
import Layout from "./pages/Layout";
import FormPage from "./pages/FormPage";
import ErrorPage from "./pages/ErrorPage";
import SuccessPage from "./pages/SuccessPage";

// custom components
import AppLoader from "./components/AppLoader";
import InfoBar from "./components/InfoBar";

import AppProviders from "./contexts";
import theme from "./theme";

import "./App.css";

const App = () => (
  <ThemeProvider theme={theme}>
    <AppProviders>
      <AppLoader />
      <InfoBar />
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<FormPage />} />
            <Route path="/success" element={<SuccessPage />} />
            <Route path="*" element={<ErrorPage />} />
          </Route>
        </Routes>
      </HashRouter>
    </AppProviders>
  </ThemeProvider>
);

export default App;
