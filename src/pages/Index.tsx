import { useEffect, useState } from "react";
import type { CreateTask, Task } from "../types";
import { supabase } from "../supabase-client";



const Index = () => {

    const [taskList, setTaskList] = useState<Task[]>([])

    const [task, setTask] = useState<CreateTask>({
        title: "",
        description: "",
    })

    const fetchTasks = async () => {
        const { data: tasks, error } = await supabase.from("tasks")
            .select("*").order("created_at", { ascending: true });

        if (error) {
            alert(`Error fetching tasks ${error.message}`)
            return;
        }

        setTaskList(tasks);
        return
    }

    const handlAddTask = async (e: any) => {
        e.preventDefault();
        console.log(task);
        const { error } = await supabase.from("tasks").insert(task)

        if (error) {
            alert(`Error adding task ${error.message}`)
        }

        setTask({
            title: "",
            description: "",
        })
    }

    const handleDeleteTask = async (id: string) => {
        const { error } = await supabase.from("tasks").delete().eq("id", id)

        if (error) {
            alert(`Error deleting task ${error.message}`)
            return;
        }

        fetchTasks();
    }

    const handleLogout = async () => {
        const { error } = await supabase.auth.signOut();

        if (error) {
            alert(`Error al cerrar sesion ${error.message}`)
            return;
        }
    }

    useEffect(() => {
        fetchTasks();
    }, []);

    return (
        <div className="min-h-screen bg-[#1a1a1a] text-white flex flex-col items-center py-10 px-4">
            <div className="flex justify-end">
                <button
                    onClick={handleLogout}
                    className="bg-[#1a1a1a] hover:bg-[#252525] text-white px-8 py-2 rounded border border-gray-700 transition-colors">
                    Logout
                </button>
            </div>
            <h1 className="text-3xl font-bold mb-8 text-gray-200">Task Manager CRUD</h1>

            <form onSubmit={handlAddTask} className="w-full max-w-2xl space-y-4 mb-8">
                <input
                    type="text"
                    onChange={(e) => setTask({ ...task, title: e.target.value })}
                    placeholder="Task Title"
                    className="w-full bg-[#2a2a2a] border border-gray-600 rounded p-3 text-gray-300 focus:outline-none focus:border-gray-500"
                />
                <textarea
                    placeholder="Task Description"
                    onChange={(e) => setTask({ ...task, description: e.target.value })}
                    className="w-full bg-[#2a2a2a] border border-gray-600 rounded p-3 text-gray-300 focus:outline-none focus:border-gray-500 h-24 resize-none"
                />
                <div className="flex justify-center">
                    <button className="bg-[#1a1a1a] hover:bg-[#252525] text-white px-8 py-2 rounded border border-gray-700 transition-colors">
                        Add Task
                    </button>
                </div>
            </form>

            <div className="w-full max-w-2xl space-y-4">
                {taskList.map((task) => (
                    <div
                        key={task.id}
                        className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-6 flex flex-col items-center text-center shadow-sm"
                    >
                        <h3 className="text-xl font-bold mb-2 text-gray-200">{task.title}</h3>
                        <span className="inline-block bg-[#2d3748] text-blue-300 px-3 py-1 rounded text-sm mb-4">
                            {task.description}
                        </span>
                        <div className="flex gap-4">
                            <button
                                onClick={() => handleDeleteTask(task.id)}
                                className="bg-[#1a1a1a] hover:bg-[#252525] text-white px-6 py-1.5 rounded border border-gray-700 transition-colors text-sm">
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Index;
