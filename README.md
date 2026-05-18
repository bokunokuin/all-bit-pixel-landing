# All-Bit Landing Page - Handoff Bundle

## 專案現況
- **前端**: 單頁 React (UMD) + CSS + HTML。
- **視覺**: 已完成 Modern Pixel 風格設計，包含動態進度條、服務卡片及背景裝飾方格。
- **需求**: 實作後端 API 連接，將報名表單資料儲存至本地。

## 實作指令 (Gemini CLI)
1. **保留視覺**: 禁止修改 `.css`、`.hero`、`.decorative-square` 及所有 HTML 結構。
2. **後端**: 已建立 `backend.js` 使用 Express + `data.json`。
3. **前端連接**: 修改 `all-bit-landing.html` 中的 `handleSubmit` 函式，使用 `fetch` POST 到 `/api/join`。

## 運行方式
1. `node backend.js` (啟動 API 伺服器)
2. 在瀏覽器開啟 `all-bit-landing.html` (建議使用 Live Server 或直接開啟)
