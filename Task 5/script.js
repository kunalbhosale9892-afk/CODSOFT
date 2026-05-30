const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

// Listens for Enter key presses in input field
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addNewTask();
    }
});

function addNewTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        alert('Please enter a valid task description!');
        return;
    }

    // Create container elements
    const li = document.createElement('li');
    
    const textSpan = document.createElement('span');
    textSpan.innerText = taskText;
    // Click action toggles completion line-through style markings
    textSpan.onclick = function() {
        li.classList.toggle('completed');
    };

    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = 'Delete';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.onclick = function() {
        taskList.removeChild(li);
    };

    // Construct DOM node layout trees
    li.appendChild(textSpan);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    // Reset input text buffer field cleanly
    taskInput.value = '';
}