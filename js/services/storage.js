// Definimos una constante para la llave del storage y evitar errores de tipeo
const STORAGE_KEY = 'todo_pro_tasks';

// Obtener todas las tareas (Read)
export const getTasks = () => {
    const tasks = localStorage.getItem(STORAGE_KEY);
    return tasks ? JSON.parse(tasks) : [];
};

// Sobrescribir todo el array de tareas (Save general)
export const saveTasks = (tasks) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

// Agregar una nueva tarea (Create)
export const addTask = (task) => {
    const tasks = getTasks();
    tasks.push(task);
    saveTasks(tasks);
};

// Actualizar una tarea existente, útil para cambiar el estado a "Completada" (Update)
export const updateTask = (updatedTask) => {
    const tasks = getTasks();
    const index = tasks.findIndex(t => t.id === updatedTask.id);
    
    if (index !== -1) {
        tasks[index] = updatedTask;
        saveTasks(tasks);
    }
};

// Eliminar una tarea por su ID (Delete)
export const deleteTask = (id) => {
    let tasks = getTasks();
    tasks = tasks.filter(t => t.id !== id);
    saveTasks(tasks);
};