import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { TeamProvider } from "./context/TeamContext";
import AppRoutes from "./routes";
import { ConfigProvider } from "antd";
import './App.css'

function App() {
  return (
    <AuthProvider>
      <TeamProvider>
        <ConfigProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </ConfigProvider>
      </TeamProvider>
    </AuthProvider>
  )
}

export default App








