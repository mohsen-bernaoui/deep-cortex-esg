import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path"

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;

          // PDF generation — only loaded on report-builder page
          if (id.includes('jspdf') || id.includes('html2canvas')) {
            return 'vendor-pdf';
          }
          // Charts — only loaded on ESG dashboard pages
          if (id.includes('recharts') || id.includes('d3-') || id.includes('d3/')) {
            return 'vendor-charts';
          }
          // Animation — framer-motion is large, isolate it
          if (id.includes('framer-motion') || id.includes('/motion/')) {
            return 'vendor-motion';
          }
          // Drag-and-drop — only loaded on report-builder
          if (id.includes('react-dnd')) {
            return 'vendor-dnd';
          }
          // Radix UI primitives — UI kit, loaded on most pages but separable
          if (id.includes('@radix-ui')) {
            return 'vendor-radix';
          }
          // State management
          if (
            id.includes('@reduxjs/toolkit') ||
            id.includes('react-redux') ||
            id.includes('react-query') ||
            id.includes('zustand') ||
            id.includes('immer')
          ) {
            return 'vendor-state';
          }
          // Forms and validation
          if (
            id.includes('react-hook-form') ||
            id.includes('@hookform') ||
            id.includes('zod')
          ) {
            return 'vendor-forms';
          }
          // React core — smallest possible initial chunk
          if (
            id.includes('react-dom') ||
            id.includes('react-router') ||
            id.includes('scheduler')
          ) {
            return 'vendor-react';
          }
          // Everything else in node_modules
          return 'vendor-misc';
        },
      },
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
