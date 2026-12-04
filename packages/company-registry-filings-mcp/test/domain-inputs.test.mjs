import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import Ajv2020 from 'ajv/dist/2020.js';
const config=JSON.parse(await readFile(new URL('../vertical.config.json',import.meta.url)));
const cases={"get_registered_company": [[{}, false], [{"jurisdiction": "gb"}, false], [{"company_number": "00445790"}, false], [{"jurisdiction": "gb", "company_number": "00445790"}, true], [{"url": "https://opencorporates.com/companies/gb/00445790"}, true]], "list_company_filings": [[{}, false], [{"jurisdiction": "gb"}, false], [{"jurisdiction": "gb", "company_number": "00445790"}, true]]};
const ajv=new Ajv2020({strict:true});
for(const [name,rows]of Object.entries(cases)){test(name+' rejects incomplete or ambiguous business identifiers',()=>{const validate=ajv.compile(config.bindings.find(b=>b.name===name).inputSchema);for(const [input,expected]of rows)assert.equal(validate(input),expected,JSON.stringify(input));});}
