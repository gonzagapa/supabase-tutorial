export interface Task {
    title: string;
    description: string;
    created_at: string;
    id: string;
}

export interface CreateTask extends Partial<Task> { }