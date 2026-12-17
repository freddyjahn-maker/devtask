import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {searchTasks} from '../task-model.js';
const tasks=JSON.parse(readFileSync(new URL('./fixtures/tasks.json',import.meta.url),'utf8'));
const cases=[['API',2],['api',2],[' API ',2],['Contabilidad',0],['',6]];
for (const [query,count] of cases) {
  test(`buscar ${JSON.stringify(query)} devuelve ${count} sin modificar los datos`,()=>{
    const before=JSON.stringify(tasks);
    const result=searchTasks(tasks,query);
    assert.equal(result.length,count);
    if(count===2)assert.deepEqual(result.map(t=>t.title),['Diseñar API de usuarios','Documentar API de tareas']);
    if(count===6)assert.deepEqual(result,tasks);
    assert.equal(JSON.stringify(tasks),before);
  });
}
