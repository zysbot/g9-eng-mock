'use strict';
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const rules = require('./senior-quality-regression.json');
function evaluate(root = path.resolve(__dirname, '..')) {
  const rows = JSON.parse(execFileSync(process.execPath, [path.join(__dirname,'senior-quality-export.js'),root],{maxBuffer:16*1024*1024,encoding:'utf8'}));
  const byId = new Map(rows.map(r=>[r.id,r]));
  if (rows.length!==1020 || byId.size!==1020) throw new Error('Expected 1020 distinct senior items');
  const results = rules.map(rule=>{
    const checks = rule.checks.map(c=>{
      const value = byId.get(c.id)?.[c.field];
      // Array fields compare exact options, not substrings inside longer options.
      const includes = term => typeof value === 'string' ? value.includes(term) : Array.isArray(value) ? value.includes(term) : false;
      const valid = typeof value === 'string' || Array.isArray(value);
      const passed = valid && (!('contains' in c) || includes(c.contains)) && (!('absent' in c) || !includes(c.absent));
      return {...c,passed};
    });
    return {id:rule.id,issues:rule.issues,status:checks.every(c=>c.passed)?'passed_regression':'failed_regression',checks};
  });
  return {itemCount:rows.length,issueRecords:rules.reduce((n,r)=>n+r.issues.length,0),passed:results.filter(r=>r.status==='passed_regression').length,failed:results.filter(r=>r.status==='failed_regression').length,results};
}
module.exports={evaluate};
if(require.main===module){
  const result=evaluate(process.argv[2]&&path.resolve(process.argv[2]));
  process.stdout.write(JSON.stringify(result,null,2)+'\n');
  if(result.failed)process.exitCode=1;
}
