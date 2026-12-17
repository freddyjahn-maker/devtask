import {loadTasks,saveTasks} from './storage.js';
import {createTask,editTask,setTaskStatus,removeTask,summarizeTasks,searchTasks} from './task-model.js';
import {validateTitle,validatePriority,validateDueDate} from './validation.js';
const $ = id => document.getElementById(id);
const form = $('task-form'), title = $('title'), description = $('description'), error = $('error');
const priority = $('priority'), dueDate = $('dueDate');
const search = $('search');
let tasks = loadTasks(), editingId = null;
function showError(message = '') { error.textContent = message; error.hidden = !message; }
function update(next) {
  try { saveTasks(next); tasks = next; render(); showError(); return true; }
  catch { showError('No se pudieron guardar los datos.'); return false; }
}
function button(label,fn) { const b=document.createElement('button'); b.type='button'; b.className='secondary'; b.textContent=label; b.addEventListener('click',fn); return b; }
function resetForm() { form.reset(); editingId=null; $('form-title').textContent='Nueva tarea'; $('save').textContent='Agregar tarea'; $('cancel-edit').hidden=true; showError(); }
function beginEdit(task) {
  editingId=task.id; title.value=task.title; description.value=task.description;
  priority.value=task.priority; dueDate.value=task.dueDate;
  $('form-title').textContent='Editar tarea'; $('save').textContent='Guardar cambios'; $('cancel-edit').hidden=false; showError(); title.focus();
}
function render() {
  const summary=summarizeTasks(tasks);
  for(const key of ['total','pending','completed']) $(key).textContent=summary[key];
  const visible=searchTasks(tasks,search.value);
  $('visible-count').textContent=`${visible.length} de ${tasks.length} tareas visibles`;
  $('empty').hidden=visible.length!==0;
  $('empty').textContent=tasks.length===0?'No hay tareas todavía.':'No se encontraron tareas.';
  const list=$('task-list'); list.replaceChildren();
  for(const task of visible){
    const item=document.createElement('li'); if(task.completed)item.classList.add('done');
    const checkbox=document.createElement('input'); checkbox.type='checkbox'; checkbox.checked=task.completed; checkbox.setAttribute('aria-label','Cambiar estado de '+task.title);
    checkbox.addEventListener('change',()=>{if(!update(setTaskStatus(tasks,task.id,checkbox.checked)))checkbox.checked=task.completed;});
    const content=document.createElement('div'); content.className='task-text';
    const heading=document.createElement('strong'); heading.textContent=task.title;
    const detail=document.createElement('p'); detail.textContent=task.description;
    const state=document.createElement('small'); state.textContent=task.completed?'Completada':'Pendiente';
    state.textContent += ' · Prioridad: '+task.priority+' · Vencimiento: '+(task.dueDate||'Sin fecha');
    content.append(heading,detail,state); item.append(checkbox,content);
    const controls=document.createElement('div'); controls.className='task-controls';
    controls.append(button('Editar',()=>beginEdit(task)),button('Eliminar',()=>{if(window.confirm('¿Eliminar esta tarea?')&&update(removeTask(tasks,task.id))&&editingId===task.id)resetForm();}));
    item.append(controls);list.append(item);
  }
}
form.addEventListener('submit',event=>{
  event.preventDefault();const value=title.value.trim(),details=description.value.trim();
  if(!validateTitle(value)){showError('Ingresá un título de 1 a 80 caracteres.');title.focus();return;}
  if(!validatePriority(priority.value)||!validateDueDate(dueDate.value)){showError('Verificá la prioridad y el vencimiento.');return;}
  const next=editingId?editTask(tasks,editingId,value,details,priority.value,dueDate.value):[...tasks,createTask(value,details,priority.value,dueDate.value)];
  if(update(next))resetForm();
});
$('cancel-edit').addEventListener('click',resetForm);
search.addEventListener('input',render);
$('clear-search').addEventListener('click',()=>{search.value='';render();search.focus();});
render();
