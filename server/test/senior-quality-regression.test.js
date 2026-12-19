'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {evaluate} = require('../../tools/senior-quality-regression.js');
test('高三題庫：已知 48 題瑕疵及配對問題的回歸檢查',()=>{
 const result = evaluate();
 assert.equal(result.passed,48,JSON.stringify(result.results.filter(r=>r.status==='failed_regression'),null,2));
 assert.equal(result.issueRecords,50);
 assert.equal(result.failed,0);
});
