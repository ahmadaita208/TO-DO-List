const taskInput = document.getElementById('taskInput');
const prioritySelect = document.getElementById('prioritySelect');
const todoList = document.getElementById('todoList');
const doingList = document.getElementById('doingList');
const doneList = document.getElementById('doneList');

let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];

renderTasks();

function addTask() {
    const text = taskInput.value.trim();
    const priority = prioritySelect.value;

    if (text === "") {
        alert("يرجى كتابة عنوان المهمة!");
        return;
    }

    const newTask = {
        id: Date.now(), 
        title: text,
        priority: priority,
        status: 'todo' 
    };

    tasks.push(newTask);
    saveAndRender();
    taskInput.value = ""; 
}

function renderTasks() {
    todoList.innerHTML = "";
    doingList.innerHTML = "";
    doneList.innerHTML = "";

    let counts = { todo: 0, doing: 0, done: 0 };

    tasks.forEach(task => {
        counts[task.status]++;

        const priorityClass = getPriorityStyle(task.priority);

        const taskCard = `
            <div class="bg-white p-4 rounded-xl shadow-sm border-r-4 ${priorityClass} mb-3 animate-fade-in">
                <div class="flex justify-between items-start mb-2">
                    <span class="text-[10px] font-bold uppercase px-2 py-1 rounded bg-gray-100 text-gray-600">
                        ${task.priority}
                    </span>
                    <button onclick="deleteTask(${task.id})" class="text-gray-300 hover:text-red-500 transition-colors">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>
                <h3 class="text-gray-800 font-bold text-sm mb-4">${task.title}</h3>
                <div class="flex gap-2">
                    ${getActionButtons(task)}
                </div>
            </div>
        `;

        if (task.status === 'todo') todoList.innerHTML += taskCard;
        else if (task.status === 'doing') doingList.innerHTML += taskCard;
        else if (task.status === 'done') doneList.innerHTML += taskCard;
    });

    updateCounters(counts);
}

function moveTask(id, newStatus) {
    tasks = tasks.map(t => t.id === id ? { ...t, status: newStatus } : t);
    saveAndRender();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveAndRender();
}

function clearAll() {
    if (confirm("هل تريد حذف كافة المهام؟")) {
        tasks = [];
        saveAndRender();
    }
}

function saveAndRender() {
    localStorage.setItem('myTasks', JSON.stringify(tasks));
    renderTasks();
}

function getPriorityStyle(p) {
    if (p === 'high') return 'border-red-500';
    if (p === 'medium') return 'border-yellow-500';
    return 'border-blue-500';
}

function getActionButtons(task) {
    if (task.status === 'todo') 
        return `<button onclick="moveTask(${task.id}, 'doing')" class="w-full bg-indigo-50 text-indigo-600 py-1.5 rounded-lg text-xs font-bold hover:bg-indigo-100">بدء التنفيذ</button>`;
    if (task.status === 'doing') 
        return `<button onclick="moveTask(${task.id}, 'done')" class="w-full bg-green-50 text-green-600 py-1.5 rounded-lg text-xs font-bold hover:bg-green-100">تم الإنجاز</button>`;
    return `<span class="text-green-500 text-xs font-bold w-full text-center">✓ منتهية</span>`;
}

function updateCounters(c) {
    if(document.getElementById('todoCount')) document.getElementById('todoCount').innerText = c.todo;
    if(document.getElementById('doingCount')) document.getElementById('doingCount').innerText = c.doing;
    if(document.getElementById('doneCount')) document.getElementById('doneCount').innerText = c.done; 
}