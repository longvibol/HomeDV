import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../server/index.js',import.meta.url),'utf8');
const wrap=Function('return '+source.match(/const wrap=(.*?);\n/)[1])();
test('middleware receives next and continues',async()=>{let calls=0;await wrap(async(req,res,next)=>next())({}, {}, err=>{assert.equal(err,undefined);calls++});assert.equal(calls,1)});
test('async failures reach error handler',async()=>{const error=new Error('failure');let seen;await wrap(async()=>{throw error})({}, {}, e=>seen=e);assert.equal(seen,error)});
test('sync failures reach error handler',async()=>{const error=new Error('failure');let seen;await wrap(()=>{throw error})({}, {}, e=>seen=e);assert.equal(seen,error)});
