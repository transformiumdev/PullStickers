import PreferencesProvider from "./context/PreferencesProvider";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <PreferencesProvider>
      <AppRoutes />
    </PreferencesProvider>
  );
}

export default App;
