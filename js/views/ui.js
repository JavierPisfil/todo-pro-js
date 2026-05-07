// Diccionarios para mapear valores a clases CSS de Bootstrap y nuestros estilos personalizados
const priorityColors = {
    'Alta': { border: 'border-high', badge: 'bg-danger text-danger' },
    'Media': { border: 'border-medium', badge: 'bg-warning text-warning' },
    'Baja': { border: 'border-low', badge: 'bg-success text-success' }
};

const statusColors = {
    'Pendiente': 'bg-secondary text-secondary',
    'En progreso': 'bg-info text-info',
    'Completada': 'bg-secondary text-muted'
};

// js/views/ui.js - Actualiza la función createTaskHTML
const createTaskHTML = (task) => {
    const isCompleted = task.status === 'Completada';
    const borderClass = isCompleted ? 'border-completed' : priorityColors[task.priority].border;
    
    // Botón de avance de fase (Pendiente -> En progreso -> Completada)
    let nextStateBtn = '';
    if (task.status === 'Pendiente') {
        nextStateBtn = `<button class="btn btn-sm btn-outline-primary next-state-btn me-2" title="Pasar a En Progreso"><i class="fa-solid fa-arrow-right"></i></button>`;
    } else if (task.status === 'En progreso') {
        nextStateBtn = `<button class="btn btn-sm btn-outline-success next-state-btn me-2" title="Finalizar tarea"><i class="fa-solid fa-check"></i></button>`;
    }

    return `
        <div class="card task-card ${borderClass} p-3 d-flex flex-row align-items-center mb-3" data-id="${task.id}">
            <div class="flex-grow-1">
                <div class="task-title ${isCompleted ? 'text-muted text-decoration-line-through' : ''}" style="${!isCompleted ? 'color: #0b2d63; font-weight: bold;' : ''}">${task.title}</div>
                <div class="d-flex gap-2 mt-1">
                    <span class="badge badge-custom ${isCompleted ? 'bg-secondary bg-opacity-10 text-muted' : priorityColors[task.priority].badge + ' bg-opacity-25'}">${task.priority}</span>
                    <span class="badge badge-custom bg-primary bg-opacity-10 text-primary">${task.category}</span>
                    <span class="badge badge-custom bg-dark bg-opacity-10 text-dark">${task.status}</span>
                </div>
            </div>
            <div class="d-flex align-items-center">
                ${nextStateBtn}
                <button class="btn btn-sm btn-outline-secondary edit-btn me-2" title="Editar"><i class="fa-solid fa-pen"></i></button>
                <button class="btn btn-sm btn-outline-danger delete-btn" title="Eliminar"><i class="fa-solid fa-trash"></i></button>
            </div>
        </div>
    `;
};

// Función principal para renderizar la lista completa
export const renderTasks = (tasks) => {
    const pendingContainer = document.getElementById('pending-tasks-container');
    const completedContainer = document.getElementById('completed-tasks-container');

    // Limpiamos los contenedores antes de re-dibujar
    pendingContainer.innerHTML = '';
    completedContainer.innerHTML = '';

    tasks.forEach(task => {
        const taskHTML = createTaskHTML(task);
        if (task.status === 'Completada') {
            completedContainer.insertAdjacentHTML('beforeend', taskHTML);
        } else {
            pendingContainer.insertAdjacentHTML('beforeend', taskHTML);
        }
    });
};

// Actualizar contadores del Dashboard superior
export const updateDashboardStats = (tasks) => {
    const highPriority = tasks.filter(t => t.priority === 'Alta' && t.status !== 'Completada').length;
    const inProgress = tasks.filter(t => t.status === 'En progreso').length;
    const completed = tasks.filter(t => t.status === 'Completada').length;
    const total = tasks.length;

    document.getElementById('stat-high').textContent = highPriority;
    document.getElementById('stat-progress').textContent = inProgress;
    document.getElementById('stat-completed').textContent = completed;
    document.getElementById('stat-total').textContent = total;
};

// Limpiar el formulario después de guardar
export const clearForm = () => {
    document.getElementById('task-form').reset();
};