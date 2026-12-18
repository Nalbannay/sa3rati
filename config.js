// إعدادات المزامنة بين الأجهزة (اختياري).
// حطي هني رابط مشروع Supabase والمفتاح العام (anon / publishable) — هذا المفتاح آمن يكون علني
// لأن الجدول محمي بقواعد RLS اللي في ملف setup.sql.
// لا تحطين مفتاح Claude API هني أبداً — ذاك ينحط من إعدادات التطبيق على كل جهاز.
window.SA3RATI_CONFIG = {
  supabaseUrl: '',
  supabaseAnonKey: ''
};
