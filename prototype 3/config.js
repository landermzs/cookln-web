// config.js - Versión Limpia

// 1. Configuración
const SUPABASE_URL = 'https://izreqdwaaqcsqdyazdjb.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml6cmVxZHdhYXFjc3FkeWF6ZGpiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg1NjI0NzAsImV4cCI6MjA4NDEzODQ3MH0.DI8W5FkgVQl7uJ8nELLiac-jGeCKs7fIfW4XYEnIvTg'; // <-- PEGA TU CLAVE AQUÍ

// 2. Inicialización (Usamos var para evitar errores de "ya declarado")
var supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

console.log("✅ Supabase inicializado correctamente");