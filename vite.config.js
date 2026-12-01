import { defineConfig } from 'vite';
export default defineConfig({
  build: { rollupOptions: { input: ['index.html','about.html','skills.html','projects.html','honors.html','contact.html'] } }
});