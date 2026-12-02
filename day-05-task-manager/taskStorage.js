
const STORAGE_KEY = "javascript_task_manager_v1";

// Save tasks
export function saveTasks(tasks) {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(tasks)
        );

        return true;

    } catch (error) {

        console.error("Unable to save tasks:", error);

        return false;

    }

}


// Retrieve tasks
export function loadTasks() {

    try {

        const storedData = localStorage.getItem(STORAGE_KEY);

        if (!storedData) {
            return [];
        }

        const parsedData = JSON.parse(storedData);

        // Basic data validation
        if (!Array.isArray(parsedData)) {
            return [];
        }

        return parsedData.filter((task) => {

            return (
                task !== null &&
                typeof task === "object" &&
                typeof task.id === "string" &&
                typeof task.title === "string" &&
                typeof task.completed === "boolean"
            );

        });

    } catch (error) {

        console.error("Unable to load tasks:", error);

        return [];

    }

}
