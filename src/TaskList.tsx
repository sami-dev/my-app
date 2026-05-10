interface Task {
    id: number;
    text: string;
    done: boolean;
}

const tasks: Task[] = [
    { id: 1, text: 'Learn React', done: true },
    { id: 2, text: 'Learn TypeScript', done: true },
    { id: 3, text: 'Done Something cool', done: false }
];

function TaskList() {
    return (
        <ul>
            {tasks.map((task) => (
                <li
                    key={task.id}
                    style={{ textDecoration: task.done ? 'line-through' : 'none' }}
                >
                    {task.text}
                </li>
            ))
            }
        </ul >
    );
}

export default TaskList;