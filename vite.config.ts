import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  },
  build: {
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      output: {
        manualChunks: {
          // Split heavy libraries into separate chunks
          'recharts': ['recharts'],
          'framer-motion': ['framer-motion'],
          'lucide-react': ['lucide-react'],
          // Split components into separate chunks
          'statistics': ['./src/components/Statistics.tsx'],
          'performance-chart': ['./src/components/PerformanceChart.tsx'],
          'trade-distribution-chart': ['./src/components/TradeDistributionChart.tsx'],
          'edit-trade-modal': ['./src/components/EditTradeModal.tsx'],
          'settings-modal': ['./src/components/SettingsModal.tsx']
        }
      }
    }
  }
})