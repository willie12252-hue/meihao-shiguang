# 美好蒔光 Bucket List — 交接檔（2026-12-05 更新 v3）

## 是什麼
公開給大家用的「人生待辦清單」手機 App 網頁（直式）。每個人登入後雲端同步自己的清單。

## 已確認（Willie 都點過 OK）
- 名稱：美好蒔光 Bucket List
- 美術風格：日本扁平插畫＋絹印／Risograph 顆粒（參考 Willie 給的「のんびりガーデンホテル」海報、山の上デザイン網站）。配色湖水綠 #28bcc2、黃綠、嫩黃、淡藍、薰衣草、珊瑚紅點綴
- 封面：封面主視覺_v3_扁平風.png；徽章：徽章總表_v2_扁平風.png（已切成 badges/b1~b9.webp）
- ChatGPT 生圖對話（扁平風系列）：https://chatgpt.com/c/6b137e18-cdec-83ec-8cdd-f24bc4269202
- 架構：Cloudflare Pages ＋ Supabase（帳號／清單／照片）＋ GitHub；訪客先存手機（localStorage key bucketlist.v1），登入後同步
- 登入：Google ＋ LINE（Supabase 沒內建 LINE → Cloudflare Pages Function 換 token 後建立 Supabase 使用者）
- 語言：繁中＋英＋日＋韓（介面四語；靈感庫／主題清單內容目前中英，日韓顯示英文 → 待補）

## v3 功能（已完成，預覽 https://claude.ai/artifact/AGj5XY1ARgxEczWpAPMcDz）
- 開場封面 → 加到主畫面教學 → 底部五分頁：首頁／清單／靈感／回憶／我的
- 首頁：人生倒數（生日＋想活到幾歲，可不選→顯示已走過幾天）、狀態進度、今年3件事、最近寫下
- 四段狀態：想望→規劃→進行中→完成（記日期），詳情頁可推進狀態
- 里程碑：每個願望可加小步驟、勾選、進度條
- 靈感庫：6 組主題清單（和爸媽、30歲前、台灣10景、一個人、另一半、孩子）一鍵整組加入＋100 個點子
- 回憶牆：完成時照片＋心得
- 我的：暱稱、生日、想活到幾歲、語言、9 枚成就徽章、各分類進度、分享整份清單圖（1080×1920）
- 單項完成分享圖卡（1080×1350）

## v4（2026-12-05）
- 介面依 ChatGPT「介面參考圖_v1.png」改版：插畫天空大字倒數、四色狀態卡、詳情頁插畫橫幅＋彩色狀態圖示＋里程碑進度條、我的頁頭像＋徽章、黃色分頁膠囊
- 分享：「分享到 IG／FB」用手機系統分享面板直接帶圖片（navigator.share files），不用先存圖；只有在正式網址（https）有效，claude 預覽框內會被擋
- Supabase：Willie 決定**共用現有專案 magic-coloring-park**（建議表名加前綴 bl_）

## v5.2（2026-12-05）
- 強制淺色模式、日期欄修正、花草裝飾固定貼在分頁列上方

## 下一步（Willie 已同意）
1. ✅（2026-12-05 完成）Supabase magic-coloring-park（ref guzsacdlwxbiqnxhxmqg）已建 bl_profiles(id,nick,bday,life,lang,badges) / bl_items(id,user_id,data jsonb,deleted,updated_at，主鍵 user_id+id) ＋ RLS（只能讀寫自己）、私有 bucket bl-photos（路徑 user_id/…，5MB，jpg/png/webp）
2. 資料表：profiles(id, nick, bday, life, lang, badges) / items(id, user_id, data jsonb, updated_at) ＋ RLS；Storage bucket photos（私有，路徑 user_id/…）
3. Google 登入：Google Cloud Console 建 OAuth 用戶端 → 填進 Supabase Auth（用 Willie Mac Chrome 自動操作，他只按同意）
4. LINE 登入：LINE Developers 建 LINE Login channel → Cloudflare Function
5. GitHub repo（上次 GH_TOKEN 失效，要用 Willie Mac Chrome 的 willie1225 帳號）→ Cloudflare Pages 自動部署
6. 手機實測、上架數位工作總部、交付項目勾選（project-deliverables skill）

## 檔案（本資料夾）
- index.html（v3 單檔）、cover.jpg、badges.zip（b1~b9.webp）
- 封面主視覺_v3_扁平風.png、徽章總表_v2_扁平風.png
- 舊版：index_v2_舊版.html、cover_v2_舊版.jpg、封面主視覺_v2_直式.png

- 2026-12-06：接上怪獸統計中心（index 載入 stats.js；Supabase 帳號建立 2 分鐘內第一次登入＝signup()）
