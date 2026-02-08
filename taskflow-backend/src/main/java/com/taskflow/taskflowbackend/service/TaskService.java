package com.taskflow.taskflowbackend.service;
import org.springframework.stereotype.Service;

import com.taskflow.taskflowbackend.model.Priority;
import com.taskflow.taskflowbackend.model.Task;
import com.taskflow.taskflowbackend.model.TaskStatus;

import java.util.ArrayList;
import java.util.List;

@Service
public class TaskService {

    private final List<Task> tasks = new ArrayList<>();
    private long idCounter = 1;

    public List<Task> getAllTasks() {
        return tasks;
    }

    public Task addTask(Task task) {
    task.setId(idCounter++);
    if (task.getStatus() == null) {
        task.setStatus(TaskStatus.TODO);
    }
    if (task.getPriority() == null) {
        task.setPriority(Priority.MEDIUM);
    }
    tasks.add(task);
    return task;
}


   public Task updateStatus(long id, String status) {
    TaskStatus newStatus = TaskStatus.valueOf(status);

    for (Task task : tasks) {
        if (task.getId() == id) {
            task.setStatus(newStatus);
            return task;
        }
    }
    throw new RuntimeException("Task not found");
}


    public void deleteTask(long id) {
        tasks.removeIf(task -> task.getId() == id);
    }
}
