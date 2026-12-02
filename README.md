# 下冊第4章 生物與環境的交互作用｜黏土生態島

國中自然（生物）下冊第 4 章互動學習網站，屬於「生物學習網站」的一章。風格是原創的「黏土動畫／定格動畫」：柔軟黏土質感、指紋與手工痕跡、一格一格跳動的定格動作。所有角色（陶陶、芽芽、嚼嚼、菇婆）與圖案都是原創、由程式繪製。

網址（上線後）：https://batyunching.github.io/bio2-ch4/

## 網站內容

| 地點 | 檔案 | 內容 |
| --- | --- | --- |
| 黏土生態島地圖 | index.html | 角色介紹、探險包（進度）、島嶼地圖、建議路線、徽章牆 |
| 4-1 數數草原 | unit4-1.html | 生物圈的組成（族群、群集、生態系、族群大小與演替） |
| 4-2 黏黏珊瑚灣 | unit4-2.html | 生物間的交互作用 |
| 4-3 捏捏森林 | unit4-3.html | 食物鏈與食物網 |
| 4-4 陽光金字塔 | unit4-4.html | 能量的流動與物質循環（含碳循環圖） |
| 4-5 環島旅行碼頭 | unit4-5.html | 生態系的類型 |
| 黏土遊樂場 | games/index.html | 6 款遊戲入口與排行榜 |
| ① 陶陶的捉放大作戰 | games/capture.html | 捉放法、樣區法、選調查方法 |
| ② 關係黏黏樂 | games/relation.html | 五種交互作用分類＋救救農場 |
| ③ 食物網捏捏工坊 | games/foodweb.html | 接食物鏈、數食物網、消失一種生物 |
| ④ 能量疊疊樂 | games/energy.html | 能量金字塔、10% 計算、碳循環拼圖 |
| ⑤ 生態系旅行社 | games/travel.html | 讀線索猜生態系 |
| 加碼 演替定格動畫 | games/succession.html | 排序森林大火後的演替畫格 |
| 闖關總複習 | quiz.html | 80 題題庫（練習本 28 題＋自編 52 題），可選單元、題數、難度 |
| 錯題罐 | mistakes.html | 答錯的題目自動收進來，答對就移出 |
| 老師進度室 | teacher.html | 全班進度、各單元答對率、最常錯的題目；沒登入可看示範資料 |

每個單元有 4 個步驟：小短劇、重點卡、小練習、遊戲。4 步都完成就得到該單元徽章；全站共 13 枚徽章。遊戲有「練習模式」（有提示、不計分）和「挑戰模式」（計分、上排行榜）。音效預設關閉，可按上方「音效」開啟。

## 檔案

- `js/clay.js`：原創黏土角色與道具（SVG 程式繪製）
- `js/island.js`：首頁黏土生態島地圖（森林、草原、河流、湖、高山、向日葵田、珊瑚礁、碼頭與會動的小動物）
- `js/common.js`：單元資料、進度、徽章、錯題罐、音效、導覽列（localStorage 開頭 `b2ch4.`）；教學影片 ID 填在 `VIDEO_ID`
- `js/lesson.js`：單元頁（短劇、翻卡、互動圖、小練習）
- `js/board.js`：班級排行榜（雲端 `leaderboards/b2ch4-遊戲/班級`）、遊戲清單、結束畫面、練習／挑戰模式
- `js/quizkit.js`：題目元件
- `data/questions.js`：題庫；`data/figs.js`：題目附圖；`data/lessons.js`：各單元短劇與重點卡
- `總入口要更新的檔案/`：要覆蓋到總入口（bio repository）的檔案，**不要**上傳到 bio2-ch4

## 帳號

每頁 `<head>` 載入總入口的共用帳號程式：
`<script src="https://batyunching.github.io/bio/js/account.js" data-chapter="b2ch4" data-prefix="b2ch4."></script>`
學生在總入口登入一次後，就能自由選擇任何一章、任何單元，進度會同步到雲端。在自己電腦直接雙擊 `index.html` 也能使用（不需登入，進度只存在這台電腦）。

## 上線步驟（約 15 分鐘）

1. **建立網站**：在 GitHub 按右上角 **+ → New repository**，名稱填 `bio2-ch4`，選 **Public**，按 **Create repository**。再按 **uploading an existing file**，把這個資料夾裡的所有檔案和資料夾拖進去（`總入口要更新的檔案` 資料夾和 `README.md` 以外），按 **Commit changes**。
2. **開啟 GitHub Pages**：repository 的 **Settings → Pages**，「Source」選 **Deploy from a branch**，Branch 選 **main**、資料夾選 **/(root)**，按 **Save**。約 1～2 分鐘後網址會是 `https://batyunching.github.io/bio2-ch4/`。
3. **更新總入口（bio repository）**：用 `總入口要更新的檔案` 裡的檔案覆蓋 bio repository 的同名檔案：
   - `js/portal-common.js`（章節清單加入「下冊 第 4 章 生物與環境的交互作用」黏土島卡片）
   - `database.rules.json`（新增 6 個遊戲排行榜的規則；其他規則不變）
   - `index.html`（與第 3 章那次相同，若已更新過可以不換）
4. **更新 Firebase 資料庫規則**：到 Firebase 主控台 → **Realtime Database → Rules（規則）**，把 `database.rules.json` 的全部內容貼上，按 **Publish（發布）**。沒做這步，排行榜會顯示「暫時讀不到」。
5. **教學影片**（有影片後再做）：把 YouTube 影片 ID 填進 `js/common.js` 最上方的 `VIDEO_ID = ''` 引號內。
6. **測試**：用一個學生帳號從總入口進入第 4 章，用挑戰模式玩一次遊戲，確認排行榜有座號；再用老師帳號打開「老師進度室」。

## 智財自查（2026-12-02）

| 項目 | 來源 | 結果 |
| --- | --- | --- |
| 角色（陶陶、芽芽、嚼嚼、菇婆） | 本站原創，程式繪製的 SVG | ✔ 沒有使用任何既有動畫或遊戲的角色、名稱、造型 |
| 圖片、圖示、題目附圖 | 全部用程式碼繪製的 SVG，沒有外部圖片檔 | ✔ |
| 音效 | Web Audio 即時合成，沒有外部音樂檔 | ✔ |
| 字型 | Google Fonts：Zen Maru Gothic、Noto Sans TC | ✔ SIL Open Font License |
| 程式庫 | 沒有使用外部程式庫；帳號與資料庫沿用總入口的 Firebase | ✔ |
| 題目 | 練習本原題 28 題（老師同意，僅限校內使用）＋自編 52 題 | ✔ 網站若對外公開，建議改為需登入或移除練習本題目 |
| 單元文字、短劇 | 本站自行撰寫，依課綱概念改寫，沒有照抄課本 | ✔ |
