import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'            //aloow us to js and give features of react

// https://vite.dev/config/
export default defineConfig({          
  plugins: [react()],           //tells vite to use react plugin when project runs
  server: {                     //   
    proxy:{
      '/api':{
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
