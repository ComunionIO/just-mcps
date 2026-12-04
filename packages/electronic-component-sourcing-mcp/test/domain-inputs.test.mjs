import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import Ajv2020 from 'ajv/dist/2020.js';
const config=JSON.parse(await readFile(new URL('../vertical.config.json',import.meta.url)));
const cases={"get_component": [[{}, false], [{"manufacturer_part_number": "LM358DR"}, false], [{"manufacturer": "Texas Instruments"}, false], [{"manufacturer_part_number": "LM358DR", "manufacturer": "Texas Instruments"}, true], [{"distributor_part_number": "296-1014-1-ND"}, true]]};
const ajv=new Ajv2020({strict:true});
for(const [name,rows]of Object.entries(cases)){test(name+' rejects incomplete or ambiguous business identifiers',()=>{const validate=ajv.compile(config.bindings.find(b=>b.name===name).inputSchema);for(const [input,expected]of rows)assert.equal(validate(input),expected,JSON.stringify(input));});}
