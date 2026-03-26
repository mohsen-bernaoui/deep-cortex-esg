import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path"
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-router-dom",
      "react-query",
      "react-redux",
      "@reduxjs/toolkit",
      "axios",
      "recharts",
      "lucide-react",
      "jwt-decode",
      "date-fns",
    ],
  },
})
