import { ThemeProvider } from "./components/theme-provider";
import { RouterProvider } from "react-router-dom";
import router from "./app/Routes/Index";
import { Toaster } from "@/components/ui/toaster"; // Missing import

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <RouterProvider router={router} />
      <Toaster /> {/* Missing toast provider */}
    </ThemeProvider>
  );
}

export default App;
