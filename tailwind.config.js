/** @type {import('tailwindcss').Config} */
module.exports = {
  // Quét toàn bộ file trong dự án để áp dụng CSS
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
    "./hooks/**/*.{js,jsx,ts,tsx}"
  ],
  
  // DÒNG NÀY LÀ CHÌA KHÓA ĐỂ FIX LỖI BẠN ĐANG GẶP:
  presets: [require("nativewind/preset")],
  
  theme: {
    extend: {},
  },
  plugins: [],
}