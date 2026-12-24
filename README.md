# 靜隅畫室 Jingyu Atelier

專為成人繪畫工作室打造的線上品牌與學員畫作策展網站，以溫潤紙感與藝廊編輯風格呈現油畫靜物、炭筆素描、水彩與軟粉彩作品。

## 線上預覽

網站已設定透過 GitHub Actions 自動部署至 GitHub Pages：

- https://ruka1120.github.io/jingyu-atelier/

每次推送變更至 `main` 分支，網站皆會自動重新建置並更新。

## 如何替換成自己的品牌與作品

所有網站文案、展覽期別、作品資料與聯絡方式皆集中管理於：

- [`src/data/atelierData.ts`](./src/data/atelierData.ts) — 工作室名稱、老師介紹、策展期別、學員作品、創作自述與 LINE / Instagram / Email 聯絡方式
- [`src/assets/`](./src/assets) — 作品與局部細節圖檔

## 本地開發指令

```bash
npm install
npm run dev      # 啟動開發伺服器
npm run build    # 打包正式版至 dist/
npm run lint     # 執行程式檢查
```
