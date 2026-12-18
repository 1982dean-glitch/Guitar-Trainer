// Classical 古典吉他視譜教材資料庫（空白範本，待匯入課程）
// 純前端靜態資料，掛載於 window.CLASSICAL_COURSES（於 app.js 之前以 defer 載入）
(function (global) {
  'use strict';

  global.CLASSICAL_COURSES = {};
})(typeof window !== 'undefined' ? window : globalThis);
