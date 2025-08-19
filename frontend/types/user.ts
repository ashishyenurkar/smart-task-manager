export interface Task {
  id: number;
  title: string;
  description: string;
  priority: "Low" | "Medium" | "High";
  status: "To Do" | "In Progress" | "Done";
  assignedTo: number | null;
  dependencies: number[];
  completed: boolean;
}
