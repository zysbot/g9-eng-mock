# OpenAI Cookbook 高中題庫試辦

這套工具在開發端執行，無需 API 金鑰。網站頁面及正式題庫不受影響。

## 來源及授權

- `vendor/openai/structured-outputs-evaluation.ipynb` 為 [官方 Structured Output Evaluation Cookbook](https://github.com/openai/openai-cookbook/blob/main/examples/evaluation/use-cases/structured-outputs-evaluation.ipynb) 原檔。從其中的 schema 範例取得格式，調整成題幹、選項、答案及解說，並使用 JSON Schema 驗證。
- `vendor/openai/file-search.ipynb` 為 [官方 File Search 範例](https://github.com/openai/openai-cookbook/blob/main/examples/File_Search_Responses.ipynb) 原檔。原範例使用雲端服務，本工具採用本機文件檢索。
- `vendor/openai/embeddings_utils.py` 為 [官方相似度工具](https://github.com/openai/openai-cookbook/blob/main/examples/utils/embeddings_utils.py) 原檔。`cosine_similarity.py` 抽出其中的 cosine_similarity 函式，函式內容保持原樣。以本機詞頻向量作輸入，無需產生模型嵌入。
- `schema-example.json` 從官方筆記本的 sentiment_output_schema 擷取。授權見 `vendor/openai/LICENSE`。來源以本次匯入時的 Git blob 記錄於 `sources.json`。

## 執行

需要 Node.js、Python 3、numpy 與 jsonschema。安裝 Python 套件後執行

```sh
python3 -m pip install numpy jsonschema
python3 -m unittest discover -s tools/cookbook-pilot -v
python3 tools/cookbook-pilot/run.py
python3 tools/cookbook-pilot/run.py --query "關係代名詞"
```

程式讀取五冊原創客觀題，檢查欄位、選項與答案，並從 `docs/senior-*.md` 檢索相關段落。結果包含來源、段落和相似度。若結構錯誤，程式以非零狀態結束。查詢只比對詞頻，無法保證找到語意相同的段落。

## 範圍

此試辦實際使用官方 schema 範例及相似度函式。官方筆記本中的模型評分、結構化模型輸出和 File Search 服務需要 API，本次未呼叫。現有本機驗證無法判斷語意雙解或正式課綱符合度。文件檢索只使用專案既有資料，尚未重新核實其中的外部資料。完整 RAG 還需要將檢索結果交給生成模型。本工具未部署到網站，也不提供學生即時生成題目。
