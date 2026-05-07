export default class Task {
    constructor(title, description, priority, category, status = 'Pendiente') {
        // Generamos un ID pseudo-aleatorio único basado en el timestamp actual
        this.id = Date.now().toString(36) + Math.random().toString(36).substring(2, 5);
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.category = category;
        this.status = status;
        this.createdAt = new Date().toISOString();
    }
}