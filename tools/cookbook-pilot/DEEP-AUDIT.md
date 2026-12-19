# 高中原創題庫第二輪品質檢驗

2026-12-20 台灣時間。主分支可讀取的最新版本為 `5003e40e9b4ea6624b998b0a7396f3d1c8e35849`。本次實測 768 題，其他對話進行中的 900 多題尚未出現在此快照。資料 SHA-256 及逐項結果見 [audit-768.json](audit-768.json)。

## 結果

| 項目 | 結果 |
|---|---|
| 題庫格式、答案選項、題組配置 | 768 題，0 項結構錯誤 |
| 完全重複與近似題幹／原文 | 304 個檢索單位，TF-IDF cosine ≥0.60 無候選；不代表沒有語意重複 |
| 針對性語意審查 | 已讀取 140 道片語／詞彙題、50 道獨立文法題，以及 14 組共用文意選填（140 空）；另追蹤早期抽樣問題 |
| 明確雙解 | 9 組問題，涉及 11 道客觀題（2 組文意選填各含 2 空） |
| 語序或語境待確認 | 2 道，另外原有橋梁文章邏輯銜接仍需修訂 |
| 自動測試 | 5 組均通過，含故意重複題幹及改動已知選項的測試 |

## 已發現的雙解

| 題號（原始檔索引從 0 起算） | 預設答案及合理替代 |
|---|---|
| s2-phrase-9 | As / So far as |
| s2-phrase-11 | came / ran across |
| s4-phrase-5 | run counter / contrary to |
| s4-phrase-14 | With / In regard to |
| s2-grammar-7 | sure whether / sure that |
| s3-grammar-6 | whichever / whatever dessert |
| s4-grammar-5 | Were it not / If not for |
| s2-wordfill-1-3、s2-wordfill-1-7 | noted / realized 可在同篇互換 |
| s3-wordfill-0-3、s3-wordfill-0-5 | affect / explain 可在同篇互換 |

完整具體語境、建議替代選項、引用來源和追蹤狀態見 [review-findings.json](review-findings.json)。s1-grammar-1 的 stop checking / stop to check 尚應以更明確上下文釐清；s1-cloze-0-1 的 no longer 語序亦應去除爭議干擾項。s3-cloze-1 的文章先稱完整更換橋梁較便宜，卻接著以該估算作局部整修決策，需補上變更方案的理由。這些題目格式檢查全都通過，應額外進行語言審查。

## 正式選擇題容量

大考中心115起英文參考試卷 [官方說明](https://www.ceec.edu.tw/files/file_pool/1/0O211576052915694894/02_01_%E5%AD%B8%E6%B8%AC%E8%8B%B1%E6%96%87%E8%80%83%E7%A7%91115%E8%B5%B7%E9%81%A9%E7%94%A8%E5%8F%83%E8%80%83%E8%A9%A6%E5%8D%B7%E8%AA%AA%E6%98%8E%E6%96%87%E5%AD%97.pdf) 為題型依據。按專案配額每回 10 詞彙、10 綜合、10 文意選填、4 篇章、12 閱讀，計算單冊且不跨冊的全新客觀題容量：

| 英文冊次 | 客觀題總數 | 46題五大題完整新回合 |
|---|---:|---:|
| 1 | 204 | 4 |
| 2 | 120 | 2 |
| 3 | 120 | 2 |
| 4 | 120 | 2 |
| 5 | 204 | 4 |
| 合計 | 768 | 14 |

容量為依組別與數量計算，未證明瀏覽器實際出卷、難度相若或各回合完全無重複考點。完整學測尚有混合及非選擇題，不能由46題等同整份正式學測。

## 重跑方法

在本分支根目錄執行：

```sh
python3 -m unittest discover -s tools/cookbook-pilot -v
python3 tools/cookbook-pilot/deep_audit.py --out audit-current.json
```

本機流程直接使用先前引入的 Cookbook schema 及 cosine similarity；參考資料檢索以官方詞典與大考中心說明的短摘要組成小型資料庫，已知問題查詢與候選相似度均可重跑。已知語意問題由 ChatGPT 閱讀判定，程式會追蹤原語境及替代選項是否仍在；若修改後需重新閱讀，不會自動將其判作已修正。

未呼叫付費 OpenAI Evals API、模型 Structured Outputs API 或雲端 File Search。未完成所有 768 題的獨立語意盲測，未建立完整詞彙表及歷年正式試題語意校準，未採集真實作答資料估計難易度與鑑別度。
