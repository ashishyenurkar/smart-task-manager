export class Task {
  constructor(id, title, description, priority, status, assignedTo, dependencies = []) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.priority = priority || "Low";
    this.status = status || "To Do";
    this.assignedTo = assignedTo || null;
    this.dependencies = dependencies;
    this.completed = false;
  }
}
