import React from "react";

export default function DynamicDashboard() {
    // User name for Dynamic Greeting
    const userName="Eric";
    // For Stretch 1, Add Date Display
    const today = new Date().toLocaleDateString();

    // Conditional content boolean variable
    const isPremium = false;

    const memberMsg = "Thank you for being a premium member!";
    const nonMemberMsg = "Upgrade to premium to enjoy exclusive features!";

    const tasks = [
        { id: 1, taskName: `Review "Lesson: React Basics - 1 - JavaScript UI Libraries and React"`, completed: true},
        { id: 2, taskName: `Review "Lesson: React Basics - 2 - Creating a React App and Its Components"`, completed: true},
        { id: 3, taskName: `Review "Lesson: React Basics - 3 - Creating Dynamic Web Interfaces"`, completed: false},
    ]

    // For Stretch 3. Display Task Counts
    const completedTasks = tasks.filter((t) => t.completed).length;
    const incompleteTasks = tasks.length - completedTasks;

    return (
        <div className="dashboard">
            {/* Stretch #1 - display current date*/}
            <p>{today}</p>
            
            {/* Variable 'userName' is dynamically injected, for Dynamic greeting */}
            <h1>Welcome, {userName}!</h1>

            {/* Conditional content rendering */}
            <p>
                {isPremium ? memberMsg : nonMemberMsg }
            </p>

            {/* Render the task list */}
            <ul className="task-list">
                {tasks.map((task) => (
                    <li
                        key={task.id}
                        // Stretch #2 - highlight completed tasks
                        style={{
                            fontWeight: task.completed ? 600 : 400,
                            color: task.completed ? "green" : "inherit",
                        }}
                    >{task.taskName}</li>
                ))}
            </ul>

            {/* Stretch #3 - counts/totals */}
            <div>
                <p>Completed: {completedTasks}</p>
                <p>Incomplete: {incompleteTasks}</p>
            </div>


        </div>
        
    );
}