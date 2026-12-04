import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import Ajv2020 from 'ajv/dist/2020.js';
const config=JSON.parse(await readFile(new URL('../vertical.config.json',import.meta.url)));
const cases={"inspect_page": [[{"tasks": []}, false], [{"tasks": [{"url": "https://example.com/"}, {"url": "https://example.org/"}]}, false], [{"tasks": [{}]}, false], [{"tasks": [{"url": "https://example.com/"}]}, true]]};
const ajv=new Ajv2020({strict:true});
for(const [name,rows]of Object.entries(cases)){test(name+' rejects incomplete or ambiguous business identifiers',()=>{const validate=ajv.compile(config.bindings.find(b=>b.name===name).inputSchema);for(const [input,expected]of rows)assert.equal(validate(input),expected,JSON.stringify(input));});}
