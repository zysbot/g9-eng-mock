# 高三英文原創題庫｜品質評測試辦

日期：2026-12-19（台灣時間）。對象：`zysbot/g9-eng-mock` 原始 commit `47bc305edb2e67221c459fddd39db40f029df148` 的高三原創客觀題。不是歷屆真題、非選題或正式網站的改版。

本次將 OpenAI Cookbook 的結構化結果、測試資料集、評分規則及可重現評測概念落實成**本機免費流程**；未呼叫 OpenAI Structured Outputs / Evals API，亦未建立 RAG 或向量資料庫。此報告由 ChatGPT 運用試題與解說作語言審查，不是第二位獨立人工審題者的結果。

## 本次結果

| 檢查項目 | 結果 |
|---|---:|
| 全庫客觀題 | 600 |
| 程式結構檢查異常 | 0 |
| 分層固定抽樣 | 20（五冊各四題、七類題型均涵蓋） |
| 重新作答符合預設答案 | 20 / 20 |
| 未見其他合理答案 | 17 / 20 |
| 明確存在第二個合理答案 | 2 / 20 |
| 另一答案存在語序爭議 | 1 / 20 |
| 解說需修正 | 3 / 20 |
| 另一題組敘事需澄清（所抽空格答案正確） | 1 / 20 |
| 本專案標籤白名單檢查 | 600 / 600 |
| 外部課綱逐詞核對 | 尚未執行 |

20 題中 16 題本次未發現實質問題，4 題標記為待修（包含 1 個題組層級問題）。這不代表其餘 580 題品質通過，亦不宜由此小型非等比例樣本推估整庫錯誤率。

## 優先修正

| ID | 判斷 | 原因與修改建議 |
|---|---|---|
| s2-p11 | 高：雙答案 | 在閣樓整理時偶然找到一封信，came across 與 ran across 均合理。[劍橋詞典的 run across 條目](https://dictionary.cambridge.org/dictionary/english-norwegian/run-across) 也確認可用於意外找到物品。把 ran 換為 turned，更新解說。 |
| s3-w0-3 | 高：共享選項雙解 | 第 4 格 affect/explain the results 都可成立，第 6 格 explain/affect these results 同樣都可成立；互換仍符合每個選項僅用一次的條件。把第 6 格（s3-w0-5）的上下文改成 The report tried to __6__ why bridges with the same design produced different results.，保留 explain，並同步檢查兩格解說。這是同一題組的同一項缺陷，不重複計入樣本。 |
| s1-c0-1 | 中：語序爭議 | is no longer 是標準及較自然語序；no longer is 較有標記但不宜一概判錯。[劍橋文法](https://dictionary.cambridge.org/us/grammar/british-grammar/no-longer-not-any-longer) 說明常規位置。將後者改成 no longer be，解說採「通常」而非絕對規則。 |
| s3-c1-1 | 中：題組銜接 | 本格 No matter how 正確；但工程師主張全部更換較便宜，市議會卻採局部整修，欠缺用途或預算決策的橋接。補述改為人行／自行車用途後只需小規模整修，保留空格正解。 |

逐題選答、選答理由、原鍵、唯一性、解說、標籤及外部範圍驗證狀態見 [assessment.json](assessment.json)。原題庫未更動。

## 評測規則與再執行

1. 完整結構檢查：ID 不重複、答案存在、選項數與去重、題組空格順序及數量、題目與解說存在、內部標籤白名單。
2. 固定 seed `senior-pilot-2026-12-19`，分冊／題型分層，以 SHA-256 排序決定樣本、打亂選項，保留正確的共享選項配置。每份來源檔記錄 SHA-256，內容與取得的 Git blob 一致。
3. reviewer 先讀不含答案和解說的盲答包，選答且逐項尋找其他合理答案。共享選項須檢查整組是否還有可行配置。
4. 揭示答案及原解說，再審查唯一性（pass / ambiguous / review）與解說（pass / revise），記錄瑕疵、嚴重度、實際證據、建議修法。標籤白名單不等於官方課綱驗證。
5. 使用 JSON Schema 驗證輸出，再驗證樣本 ID、來源摘要、選答索引、答案比對及所有判斷欄位的基本一致性。這個驗證不能自動證明語言判斷正確。

從本分支的 repo 根目錄執行（須有 Node.js、Python 3 與 jsonschema 套件）：

```sh
node tools/audit-senior-sample.js
python3 -m pip install jsonschema
python3 tools/validate-senior-audit.py
```

程式產物位於 `evals/senior-pilot/generated/`；不可把新題庫產物當成舊報告。來源摘要不符時，驗證器會拒絕比對；本次已實測正常資料通過及篡改來源摘要後拒絕兩種情況。新的 seed 或新版來源需要重新審查，不能沿用舊評分。

### 下一輪審查指令（給獨立審題者）

僅提供 generated/blind.json。不要讀 key.json 或現有 assessment.json。針對每題回傳 id、chosen（零起算選項索引）、alternatives（其他合理選項索引）、reason（中文理由），並對文意選填、篇章結構與混合題完整看上下文。不要以「可能是命題者想考的答案」排除同樣合理的選項；若兩選項可交換且仍符共享選項規則，必須列出。作答後才提供 key.json，逐題審核解說；有爭議需明列理由，未取得外部課綱資料不可把範圍標為已驗證。用 assessment.schema.json 統一結果格式。

## 限制與後續

- 儘管作答包未含答案，這次同一審查者曾讀取部分原始題庫；不是完全獨立盲測。建議讓另一個 AI／教師在只看到盲答包的情況下重跑。
- 內部標籤檢查不能證明全部單字、文法符合教材版本或大考中心範圍。下一階段才加入公開、適用且可追溯的官方資料，比對詞彙／題型，不應宣稱已完成 RAG。
- 未蒐集學生作答資料、未核實實證通過率或鑑別度，也未完成會考／學測難度校準。這些不能由 AI 評分取代。
- 建議先修兩個雙答案與另外兩項疑慮，重新測試，再分批擴大到 600 題；新的原創題也先過同樣的結構和語義審查再併入正式庫。

方法參考：[OpenAI Cookbook](https://github.com/openai/openai-cookbook)。本試辦為本機實作，不代表已採用 API 服務。
