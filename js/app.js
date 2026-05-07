import Task from './models/Task.js';
import { getTasks, addTask, updateTask, deleteTask } from './services/storage.js';
import { renderTasks, updateDashboardStats, clearForm } from './views/ui.js';

// 1. ESTADO GLOBAL DE LA VISTA
let currentCategory = 'Todas';
let currentStatus = 'Todas';
let searchQuery = '';

// 2. MOTOR DE FILTRADO
const getFilteredTasks = () => {
    let tasks = getTasks();

    // Filtro por Categoría
    if (currentCategory !== 'Todas') {
        tasks = tasks.filter(task => task.category === currentCategory);
    }

    // Filtro por Estado
    if (currentStatus !== 'Todas') {
        tasks = tasks.filter(task => task.status === currentStatus);
    }

    // Filtro por Búsqueda (Texto en tiempo real, ignorando mayúsculas/minúsculas)
    if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        tasks = tasks.filter(task => task.title.toLowerCase().includes(query));
    }

    return tasks;
};

// 3. FUNCIÓN CENTRAL DE ACTUALIZACIÓN
const refreshUI = () => {
    // Calculamos estadísticas con TODOS los datos
    updateDashboardStats(getTasks()); 
    // Renderizamos solo los datos FILTRADOS
    renderTasks(getFilteredTasks());
};

// 4. EVENTOS DE INICIALIZACIÓN
document.addEventListener('DOMContentLoaded', () => {
    refreshUI();
});

// 5. EVENTOS DEL FORMULARIO Y CRUD (Mantén los que ya tenías)
document.getElementById('task-form').addEventListener('submit', (e) => {
    // ... tu código anterior de submit ...
    e.preventDefault();
    const title = document.getElementById('task-title').value;
    const description = document.getElementById('task-desc').value;
    const priority = document.getElementById('task-priority').value;
    const category = document.getElementById('task-category').value;
    const status = document.getElementById('task-status').value;

    addTask(new Task(title, description, priority, category, status));
    clearForm();
    refreshUI();
});

document.addEventListener('click', (e) => {
    // ... tu código anterior de eliminar y completar (checkboxes) ...
    if (e.target.closest('.delete-btn')) {
        const id = e.target.closest('.task-card').dataset.id;
        if(confirm('¿Eliminar tarea?')) { deleteTask(id); refreshUI(); }
    }

    if (e.target.classList.contains('task-checkbox')) {
        const id = e.target.closest('.task-card').dataset.id;
        const task = getTasks().find(t => t.id === id);
        task.status = e.target.checked ? 'Completada' : 'Pendiente';
        updateTask(task);
        refreshUI();
    }
});

// 6. EVENTOS DE FILTRADO Y BÚSQUEDA (¡NUEVO!)

// Manejo de la barra de búsqueda (evento 'input' detecta cada tecla presionada)
document.getElementById('search-input').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    refreshUI();
});

// Manejo de los botones de filtro (Delegación de eventos)
document.querySelector('.filter-section').addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-filter')) {
        const filterValue = e.target.dataset.filter;
        
        // Detectar si es un botón de Categoría o de Estado basándonos en su contenedor padre
        const parentId = e.target.closest('div').id;

        if (parentId === 'category-filters') {
            currentCategory = filterValue;
        } else if (parentId === 'status-filters') {
            currentStatus = filterValue;
        }

        // Actualizar UI de los botones (quitar clase active al anterior y ponerla al nuevo)
        const container = document.getElementById(parentId);
        container.querySelectorAll('.btn-filter').forEach(btn => btn.classList.remove('active-filter'));
        e.target.classList.add('active-filter');

        refreshUI();
    }
});

// js/app.js - Agrega estos listeners al final
const editModal = new bootstrap.Modal(document.getElementById('editModal'));

document.addEventListener('click', (e) => {
    const taskCard = e.target.closest('.task-card');
    if (!taskCard) return;
    const taskId = taskCard.dataset.id;
    const tasks = getTasks();
    const task = tasks.find(t => t.id === taskId);

    // LÓGICA: AVANZAR ESTADO
    if (e.target.closest('.next-state-btn')) {
        if (task.status === 'Pendiente') task.status = 'En progreso';
        else if (task.status === 'En progreso') task.status = 'Completada';
        updateTask(task);
        refreshUI();
    }

    // LÓGICA: ABRIR MODAL DE EDICIÓN
    if (e.target.closest('.edit-btn')) {
        document.getElementById('edit-task-id').value = task.id;
        document.getElementById('edit-task-title').value = task.title;
        document.getElementById('edit-task-desc').value = task.description;
        document.getElementById('edit-task-priority').value = task.priority;
        document.getElementById('edit-task-category').value = task.category;
        editModal.show();
    }
});

// LÓGICA: GUARDAR CAMBIOS DEL MODAL
document.getElementById('save-edit-btn').addEventListener('click', () => {
    const id = document.getElementById('edit-task-id').value;
    const tasks = getTasks();
    const task = tasks.find(t => t.id === id);

    task.title = document.getElementById('edit-task-title').value;
    task.description = document.getElementById('edit-task-desc').value;
    task.priority = document.getElementById('edit-task-priority').value;
    task.category = document.getElementById('edit-task-category').value;

    updateTask(task);
    editModal.hide();
    refreshUI();
});