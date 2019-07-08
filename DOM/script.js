const button = document.querySelector('button');
const remove = document.querySelector('.remove');
const input = document.querySelector('input');
const ul = document.querySelector('ul');
const list = document.querySelector('.list');
const inputTitle = document.getElementById('inputTitle');
const listDiv = document.getElementById('listDiv');
const listUl = document.querySelector('.listUl');
const add = document.querySelector('.add');
const inputText = document.querySelector('#inputText');
const lis = listUl.children;


// create button element
function attachListItemButtons(list) {
    // Up button
    let up = document.createElement('button');
    up.textContent = 'Up';
    up.className = 'up';
    list.appendChild(up);
    // Down button
    let down = document.createElement('button');
    down.textContent = 'Down';
    down.className = 'down';
    list.appendChild(down);
    // Remove button
    let remove = document.createElement('button');
    remove.textContent = 'Remove';
    remove.className = 'remove';
    list.appendChild(remove);
}

// add buttons to existing list items
for (let i = 0; i < lis.length; i++){
    attachListItemButtons(lis[i]);
}

// mouseover and mouseout events
list.addEventListener('mouseover', (event) => {
    if (event.target.tagName == 'LI') {
        event.target.textContent = event.target.textContent.toUpperCase();
    }
});
list.addEventListener('mouseout', (event) => {
    if (event.target.tagName == 'LI') {
        event.target.textContent = event.target.textContent.toLowerCase();
    }
});

// Add new li element
button.addEventListener('click', () => {
    let li = document.createElement('li');
    li.textContent = input.value;
    ul.appendChild(li);
    input.value = '';
});

remove.addEventListener('click', () => {
    let item = document.querySelector('li:last-child');
    ul.removeChild(item);
});


// This will create a H2 element in the 'list div'
const h2 = document.createElement('h2');
list.appendChild(h2);
// event handler
inputTitle.addEventListener('keypress', () => {
    h2.textContent = inputTitle.value;
});


// Add new list with button
add.addEventListener('click', () => {
    let li = document.createElement('li');
    li.textContent = inputText.value;
    attachListItemButtons(li);
    listUl.appendChild(li);
    inputText.value = '';
});

// Remove and move item up/down
listUl.addEventListener('click', (event) => {
    if (event.target.tagName == 'BUTTON') {
        if (event.target.className == 'remove') {
            let li = event.target.parentNode;
            let ul = li.parentNode;
            ul.removeChild(li);
        }
        if (event.target.className == 'up') {
            let li = event.target.parentNode;
            let prevLi = li.previousElementSibling;
            let ul = li.parentNode;
            if (prevLi) { // to prevent top element from moving to the bottom
                ul.insertBefore(li, prevLi);
            }
        }
        if (event.target.className == 'down') {
            let li = event.target.parentNode;
            let nextLi = li.nextElementSibling;
            let ul = li.parentNode;
            if (nextLi) { // to prevent bottom element from moving to the top
                ul.insertBefore(nextLi, li);
            }
        }
    }
});