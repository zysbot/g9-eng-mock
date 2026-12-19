# 高三原創題庫 1,020 題：既知問題修訂與回歸檢查（2026-12-20）

基準主分支：`5749cce383ab77d13b5cb34da07a6c0767934005`。前一輪全庫審查： [audit/senior-1020-crosscheck-20261220](https://github.com/zysbot/g9-eng-mock/tree/audit/senior-1020-crosscheck-20261220)，commit `4a477c0471a8d178d04832401ebd626748ae99a0`。本次只處理既知疑義及修訂時發現的連帶問題，不追加題數、不改出卷配額、不宣稱重新獨立審完全庫。

## 改善與可重現結果

- 前次 50 條疑義涉及 48 個不同題號。本次保留所有 1,020 個題號、冊次、題型及考點標籤；每冊仍 204 題。因共享文章變更，正規化後 129 筆資料有差異（16 筆正解文字有變化，含改寫或替換選項，不等於 16 題原答案錯誤）。
- 高三正式模考仍按既有 46 道選擇題／62 分及各類型配額組卷；混合與寫作的既有練習不改。
- 干擾項：排除可成立的同義形式，例如 as/so far as、come/run across、with/in regard to；避免以語感硬排除可成立的語序、時態、語用與讓步解讀。
- 文意選填：為 noted/realized 與 affect/explain 加入分別可判斷的語境；須於整個共用選項池理解，不能只檢查單空。
- 證據推論：有區間重疊的工時不能推出 B 必然較長；抽樣偏差方向未知；瀏覽/使用人數的指標不可與到訪次數混用；調整時間基準與明確付款責任。
- 篇章：改寫 s5-reading-11 四題為博物館標籤及口述回憶的理解題組，s5-reading-5 原篇保留，以降低同冊情境機制重複。
- 研究事實：以 Frank 等人（2008）研究區分可直接配對與需記憶兩種實驗，不把數詞缺乏推成族群能力限制；Watts 等人（2018）重做實驗後發現控制家庭背景及早期因素會縮小關聯，不把社經條件推成信任問題。未找到特定統計或政策案例的地方，若明顯屬題目虛構情境，改標示假設或虛構，不冒充實證。
- 連帶檢查：s3-cloze-1-4 原本空格選項及文句重複 `have`，已整理成 `could hardly have imagined`；橋樑修繕費用方向也與決策一致。

## Evals：以舊版為負對照

```
node tools/senior-quality-regression.js /path/to/unmodified-repository
node tools/senior-quality-regression.js
npm run build
npm test
```

固定 48 組回歸規則涵蓋原 50 條記錄、60 項具體欄位斷言（不是只判斷內容雜湊是否改過）。舊基準 0/48 組通過；修訂後 48/48 組通過。CLI 輸出 JSON，含題號、原疑義、各條檢查與狀態；加入 npm test。選項測試用完整選項比對，共用文章測試用具體字串。此為針對已知錯誤的確定性檢查；並不代表所有合理語意均經機器窮舉、未知瑕疵不存在。文字改寫若仍正確，也可能需要更新規則並重新人工審查。完整測試所需 jsdom 依既有專案做法由本機測試依賴提供；未安裝會跳過 UI 測試，而不能稱全面通過。

## Structured Outputs / 檢索

先前審查產物已使用可驗證的 JSON schema；本次回歸工具延續題號與明確欄位的固定 JSON 結構，記錄每條檢查、原疑義與參考來源。不是再次呼叫 OpenAI Structured Outputs API 或建立新的向量資料庫。外部檢索在需要證據的問題上使用，並保留來源連結；已知問題用規則回歸，不必讓模型逐輪重做相同判斷。

- [Cambridge: as/so far as](https://dictionary.cambridge.org/us/dictionary/english/as-so-far-as-i-m-concerned)
- [Cambridge: if or whether](https://dictionary.cambridge.org/grammar/british-grammar/if-or-whether)
- [Cambridge: in/with regard to](https://dictionary.cambridge.org/us/dictionary/english/in-with-regard-to)
- [Frank et al., Number as a cognitive technology (2008)](https://pubmed.ncbi.nlm.nih.gov/18547557/)
- [Watts et al., Revisiting the Marshmallow Test (2018)](https://pubmed.ncbi.nlm.nih.gov/29799765/)

## 尚不能宣稱

回歸規則通過不證明難度、通過率或鑑別度落在官方範圍；原創題目的這些數字需要真人作答資料估計。教材冊次考點標籤未改，但不能代替各版課本逐項核對。改寫題組保留 ID 以不改出卷與記錄結構，既有錯題歷史可能仍含改寫前版本的作答；舊草稿依原本快照處理。本批以分支隔離，不覆蓋其他對話工作，合併前線上網站維持舊版。
