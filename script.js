function addTask() {
  const input = document.getElementById('taskInput');
  const taskText = input.value.trim();

  if (taskText === '') {
    alert('Please enter a task.');
    return;
  }

  const li = document.createElement('li');

  const taskContent = document.createElement('span');
  taskContent.textContent = taskText;
  taskContent.onclick = () => {
    li.classList.toggle('completed');
  };

  const deleteBtn = document.createElement('span');
  deleteBtn.textContent = '🗑';
  deleteBtn.onclick = () => li.remove();

  li.appendChild(taskContent);
  li.appendChild(deleteBtn);

  document.getElementById('taskList').appendChild(li);
  input.value = '';
}

