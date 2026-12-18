# Emily 的靈感百寶箱｜Emily's Digital Studio

全站改版 v1.9（預覽版，尚未部署）。首頁主視覺採 B 式左右分欄：移除大面積漸層色塊和邊框，背景採中性霧白 #F6F7F8，保留 C 式 Bento 功能卡片。首頁移除標語、頂部分頁、「探索我的百寶箱」區塊標題及底部指令使用提示，子頁提供「回上一頁」及「返回首頁」入口（直接開啟內建工具時，回上一頁預設返回英文百寶袋）；介面優先使用微軟正黑體（Microsoft JhengHei），缺少時使用 Noto Sans TC（透過 Google Fonts 載入；網路無法載入且未安裝時再使用系統字型），列印與文件既有專用字型保留。GitHub Pages 靜態網站，無新增後端或資料庫服務。

## 本機預覽（Mac）
若已取得單一 HTML 預覽檔，請先下載後用 Chrome 或 Safari 直接開啟，以免聊天內嵌預覽限制剪貼簿及外部新分頁。
1. 解壓縮 ZIP 並開啟解壓縮的資料夾。先雙擊 index.html 可查看首頁。
2. 為了讓搜尋與指令庫自動讀取 JSON，建議用本機 HTTP 伺服器：在「終端機」輸入 `cd `（留一個空格），將解壓縮資料夾拖進終端機，按 Enter。
3. 輸入 `python3 -m http.server 8000`，按 Enter。若沒有 Python 3，請先詢問協助。
4. 開啟瀏覽器的 http://localhost:8000/ ，完成後回終端機按 Control+C 停止。
5. 直接用檔案方式開啟指令庫時，也能手動選擇 prompts/prompts.json 預覽；首頁整合搜尋需要 HTTP。

## 頁面
- index.html：總首頁、搜尋。
- teaching.html：原本英文百寶袋首頁，原分類及五項工具入口均保留；單字練習改連到 https://coindaurore.github.io/vocab-quiz/。外部工具使用新分頁，內建工具使用同一分頁以便返回。
- assets/teaching-data.js：教學工具清單（由原本首頁抽出）。
- 原三個內建工具仍使用原檔名，保留原有列印／輸出功能與邏輯。
- prompts/index.html：指令魔法書（Prompt Spellbook）。
- prompts/prompts.json：所有指令資料；目前有 6 則示範資料，並非已匯入個人收藏。
- assets/theme.css：共用色票及導覽。

## 更新指令
日後將 GitHub 最新的 prompts/prompts.json 與新指令交給 AI，確認不遺漏舊資料、ID 唯一且 JSON 有效，取得整份新版 JSON，再更新 GitHub 儲存庫內同一檔案並提交變更。分類及標籤自動生成，通常無需修改其他程式。

欄位：id（唯一字串）、title、category、description、tags（字串陣列）、prompt（原始完整文字）；sample: true 表示示範資料。正式內容可以省略 sample 欄位。資料須是 JSON 陣列，字串換行使用 JSON 的 \n。

注意：公開 GitHub Pages 的 JSON 內容任何訪客都可能查看、複製；僅有 GitHub 寫入權限者能修改正式檔案。請勿放入私人資料、金鑰、學生成績或未經授權的內容。PIRLS 原有 Gemini API 功能及考卷工具原有外部依賴保留，並非本次新增。

## 上線
預覽與驗收完成後才上傳變更。原本 GitHub Pages 網址及三個內建工具的檔案路徑維持不變。請將本資料夾內所有檔案及 assets、prompts 資料夾放在原儲存庫根目錄（不要多包一層資料夾）。先核對 GitHub 最新版本與原備份是否一致，避免覆蓋其後的更新。未經 Emily 確認不得推送。

## 本版驗證
已通過 JSON 格式、唯一 ID、所有本機 HTML 連結、所有 JavaScript 語法檢查，以及原本五項教學工具的名稱及連結比對（單字練習依指定網址更新）。克漏字工具 JavaScript 與 PIRLS JavaScript 保留原樣。指令複製加入同步備援及失敗時自動選取完整指令。單一 HTML 預覽在外部工具連結被點選時提供備用網址。單字練習與克漏字改寫的原始外部網址皆已在雲端瀏覽器直接載入操作介面（未執行測驗、改寫、雲端存取或其他業務操作）。執行環境沒有可用的本機 Chromium 二進位檔，剪貼簿流程以模擬測試驗證；實際裝置剪貼簿、手機視覺、外部服務功能、Gemini API、Word 下載及列印仍待驗收。
