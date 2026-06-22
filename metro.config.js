const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Tích hợp NativeWind vào Metro. 
// Đảm bảo bạn đã tạo file global.css ở thư mục gốc.
module.exports = withNativeWind(config, { input: "./global.css" });