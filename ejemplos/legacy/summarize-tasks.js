export function summarizeTasks(tasks) {
    let pending = 0;
    let completed = 0;
    for (const task of tasks) {
        if (task.completed === false) pending++;
        if (task.completed === true) completed++;
    }
    return {total: tasks.length, pending, completed};
}
