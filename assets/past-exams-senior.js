// 學測英文歷屆試題與官方選擇題答案 https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634（大考中心・歷年試題及答題卷）
// 每份：answers 為第 1~46 題（可機械判分）之官方答案；47、48、50 為非選擇題（簡答／填空），不列入本頁計分；
// 第 49 題為多選混合題，答案可能為 2 個以上字母組成，列在 mixed 內。
// choiceRanges 標出每個區間可選字母數（詞彙/篇章結構/閱讀為 4 選 1；文意選填為 10 選 1）。
// standards 為當年度大考中心公告之英文考科五標（頂標/前標/均標/後標/底標，級分制 0~15）。
const pastSeniorExams = [
  {
    "year": 111,
    "pages": 12,
    "answers": "BACAACBDDBADCBDDADCACIFHDGJEABDACBBACCDABBDCAD",
    "mixed": { "q": 49, "options": 6, "answer": "CD" },
    "nonSelective": [47, 48, 50],
    "choiceRanges": [[1, 20, 4], [21, 30, 10], [31, 46, 4]],
    "groups": [[11, 15], [16, 20], [21, 30], [31, 34], [35, 38], [39, 42], [43, 46]],
    "qpage": [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,5,5,5,5,6,6,6,6,8,8,8,8,9,9,9,9],
    "standards": { "top": 13, "upper": 12, "mean": 8, "lower": 5, "bottom": 4 }
  },
  {
    "year": 112,
    "pages": 12,
    "answers": "ACCBDDBAADCDBBCBAACDJBGFAHECIDCABDACDBADCDCBBC",
    "mixed": { "q": 49, "options": 8, "answer": "DF" },
    "nonSelective": [47, 48, 50],
    "choiceRanges": [[1, 20, 4], [21, 30, 10], [31, 46, 4]],
    "groups": [[11, 15], [16, 20], [21, 30], [31, 34], [35, 38], [39, 42], [43, 46]],
    "qpage": [2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,5,5,5,5,6,6,6,6,7,7,7,7,8,8,8,8],
    "standards": { "top": 13, "upper": 11, "mean": 8, "lower": 5, "bottom": 4 }
  },
  {
    "year": 113,
    "pages": 12,
    "answers": "BABBDCDCABBDDACBCADCEIJCGAHBFDDCABBDBADABCDBCC",
    "mixed": { "q": 49, "options": 6, "answer": "CF" },
    "nonSelective": [47, 48, 50],
    "choiceRanges": [[1, 20, 4], [21, 30, 10], [31, 46, 4]],
    "groups": [[11, 15], [16, 20], [21, 30], [31, 34], [35, 38], [39, 42], [43, 46]],
    "qpage": [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,5,5,5,5,6,6,6,6,8,8,8,8,9,9,9,9],
    "standards": { "top": 13, "upper": 11, "mean": 8, "lower": 5, "bottom": 3 }
  },
  {
    "year": 114,
    "pages": 12,
    "answers": "CAACCDDABABBACDDCCBAIABFDCEGJHDCABACDCABDBCADA",
    "mixed": { "q": 49, "options": 10, "answer": "CDGI" },
    "nonSelective": [47, 48, 50],
    "choiceRanges": [[1, 20, 4], [21, 30, 10], [31, 46, 4]],
    "groups": [[11, 15], [16, 20], [21, 30], [31, 34], [35, 38], [39, 42], [43, 46]],
    "qpage": [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,5,5,5,5,6,6,6,6,8,8,8,8,9,9,9,9],
    "standards": { "top": 13, "upper": 11, "mean": 8, "lower": 4, "bottom": 3 }
  },
  {
    "year": 115,
    "pages": 12,
    "answers": "BCBADACBCDBCDDAABDBCEGFDAJBIHCCEABCDACDAABCDAD",
    "mixed": { "q": 49, "options": 6, "answer": "ADE" },
    "nonSelective": [47, 48, 50],
    "choiceRanges": [[1, 20, 4], [21, 30, 10], [31, 46, 4]],
    "groups": [[11, 15], [16, 20], [21, 30], [31, 34], [35, 38], [39, 42], [43, 46]],
    "qpage": [2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,5,5,5,5,6,6,6,6,8,8,8,8,9,9,9,9],
    "standards": { "top": 13, "upper": 11, "mean": 8, "lower": 5, "bottom": 3 }
  }
];
