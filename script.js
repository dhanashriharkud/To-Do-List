var taskInput = document.querySelector('#task-input');
var btnAction = document.querySelector('#btn-action');
var taskList = document.querySelector('#task-list'); 

var tasks = [];


var emptyLi = document.createElement('li');
var emptyP = document.createElement('p');

emptyP.innerHTML = "No task available.";
emptyP.style.fontStyle = 'italic';
emptyP.style.color = "silver";

emptyLi.appendChild(emptyP);
taskList.appendChild(emptyLi);


btnAction.addEventListener('click', () => {
    if (taskInput.value === '') {
        alert('Enter your task !!');
        return;
    }

    tasks.push(taskInput.value);
    taskList.innerHTML = "";

    tasks.map((task, idx) => {
        var liEle = document.createElement('li');

        var fieldDiv = document.createElement('div');
        fieldDiv.classList.add('field');

        var checkIcon = document.createElement('i');
        checkIcon.classList.add('ri-checkbox-blank-circle-line');

        checkIcon.addEventListener('click', () => {
            checkIcon.setAttribute('class', 'ri-checkbox-circle-line');
        });

        var taskPara = document.createElement('p');
        taskPara.innerHTML = task;

        fieldDiv.appendChild(checkIcon);
        liEle.appendChild(fieldDiv);
        liEle.appendChild(taskPara);

        taskList.appendChild(liEle);
    });
});