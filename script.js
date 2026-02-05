// ============================================
// DOM Manipulation Lab - All Tasks
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded and parsed');

    // ============================================
    // TASK 1: DOM Structure and Selection
    // ============================================
    console.log('\n=== TASK 1: DOM Structure and Selection ===');

    // Using getElementById
    const headingById = document.getElementById('main-heading');
    console.log('getElementById("main-heading"):', headingById);

    // Using getElementsByClassName
    const itemsByClass = document.getElementsByClassName('list-item');
    console.log('getElementsByClassName("list-item"):', itemsByClass);
    console.log('Type:', itemsByClass.constructor.name); // HTMLCollection (Live)

    // Using getElementsByTagName
    const paragraphsByTag = document.getElementsByTagName('p');
    console.log('getElementsByTagName("p"):', paragraphsByTag);
    console.log('Type:', paragraphsByTag.constructor.name); // HTMLCollection (Live)

    // Using querySelector
    const buttonByQuery = document.querySelector('#task1-button');
    console.log('querySelector("#task1-button"):', buttonByQuery);

    // Using querySelectorAll
    const allButtons = document.querySelectorAll('button');
    console.log('querySelectorAll("button"):', allButtons);
    console.log('Type:', allButtons.constructor.name); // NodeList (Static)

    // Demonstrate live vs static collections
    console.log('\n--- Live vs Static Collections Demo ---');
    console.log('Before adding new item, list items count:', itemsByClass.length);
    const newLi = document.createElement('li');
    newLi.className = 'list-item';
    newLi.textContent = 'List Item 4 (Dynamically Added)';
    document.getElementById('task1-list').appendChild(newLi);
    console.log('After adding new item, list items count:', itemsByClass.length); // Live collection updates

    // ============================================
    // TASK 2: DOM Content Manipulation
    // ============================================
    console.log('\n=== TASK 2: DOM Content Manipulation ===');

    const contentParagraph = document.getElementById('content-paragraph');
    const lengthValue = document.getElementById('length-value');

    // Update text length display
    function updateTextLength() {
        lengthValue.textContent = contentParagraph.textContent.length;
    }
    updateTextLength();

    // innerText demonstration
    document.getElementById('update-text-btn').addEventListener('click', function() {
        contentParagraph.innerText = 'Text updated using innerText at ' + new Date().toLocaleTimeString();
        updateTextLength();
        console.log('Updated using innerText');
    });

    // innerHTML demonstration (with HTML tags)
    document.getElementById('append-text-btn').addEventListener('click', function() {
        contentParagraph.innerHTML += ' <strong>Appended text</strong> with HTML at ' + new Date().toLocaleTimeString();
        updateTextLength();
        console.log('Appended using innerHTML');
    });

    // Demonstrate difference between innerText, innerHTML, and textContent
    console.log('innerText:', contentParagraph.innerText);
    console.log('innerHTML:', contentParagraph.innerHTML);
    console.log('textContent:', contentParagraph.textContent);

    // ============================================
    // TASK 3: DOM Styling and Class Manipulation
    // ============================================
    console.log('\n=== TASK 3: DOM Styling and Class Manipulation ===');

    const stylingDemo = document.getElementById('styling-demo');
    const stylingText = stylingDemo.querySelector('p');
    let fontSize = 16;
    const colors = ['#667eea', '#e74c3c', '#28a745', '#ffc107', '#17a2b8'];
    const bgColors = ['#f0f0f0', '#fff3cd', '#d4edda', '#d1ecf1', '#f8d7da', '#e0e7ff', '#fce7f3'];
    let colorIndex = 0;
    let bgIndex = 0;
    
    // Store the background state before highlight is applied
    // null means default CSS gradient, string means user-set value
    let savedBackgroundColor = null;
    let savedBackgroundImage = null;

    // Change text color using style property
    document.getElementById('change-color-btn').addEventListener('click', function() {
        colorIndex = (colorIndex + 1) % colors.length;
        stylingText.style.color = colors[colorIndex];
        console.log('Text color changed to:', colors[colorIndex]);
    });

    // Change background color using style property
    document.getElementById('change-bg-btn').addEventListener('click', function() {
        // If highlight is active, remove it first and restore previous background
        if (stylingDemo.classList.contains('highlight')) {
            stylingDemo.classList.remove('highlight');
            // Restore saved background if it exists
            if (savedBackgroundColor !== null) {
                stylingDemo.style.backgroundImage = savedBackgroundImage || '';
                stylingDemo.style.backgroundColor = savedBackgroundColor || '';
            } else {
                stylingDemo.style.backgroundImage = '';
                stylingDemo.style.backgroundColor = '';
            }
        }
        
        bgIndex = (bgIndex + 1) % bgColors.length;
        // Clear gradient background and set solid color
        stylingDemo.style.backgroundImage = 'none';
        stylingDemo.style.backgroundColor = bgColors[bgIndex];
        
        // Save the current background state (user has explicitly set it)
        savedBackgroundColor = bgColors[bgIndex];
        savedBackgroundImage = 'none';
        
        console.log('Background color changed to:', bgColors[bgIndex]);
    });

    // Increase font size
    document.getElementById('increase-font-btn').addEventListener('click', function() {
        fontSize += 2;
        stylingText.style.fontSize = fontSize + 'px';
        console.log('Font size increased to:', fontSize + 'px');
    });

    // Decrease font size
    document.getElementById('decrease-font-btn').addEventListener('click', function() {
        if (fontSize > 12) {
            fontSize -= 2;
            stylingText.style.fontSize = fontSize + 'px';
            console.log('Font size decreased to:', fontSize + 'px');
        }
    });

    // Toggle class using classList
    document.getElementById('toggle-class-btn').addEventListener('click', function() {
        const hasHighlight = stylingDemo.classList.contains('highlight');
        
        if (hasHighlight) {
            // Removing highlight - restore the saved background state
            stylingDemo.classList.remove('highlight');
            
            // Restore the background that was there before highlight
            if (savedBackgroundColor !== null) {
                // User had explicitly set a background color, restore it
                stylingDemo.style.backgroundImage = savedBackgroundImage || '';
                stylingDemo.style.backgroundColor = savedBackgroundColor || '';
            } else {
                // No background was explicitly set by user, restore to default (empty = CSS gradient)
                stylingDemo.style.backgroundImage = '';
                stylingDemo.style.backgroundColor = '';
            }
        } else {
            // Adding highlight - save current background state first
            // Check if there's an inline background style set (user has changed it)
            const currentBgColor = stylingDemo.style.backgroundColor;
            const currentBgImage = stylingDemo.style.backgroundImage;
            
            // Only save if user has explicitly set a background (not default CSS)
            if (currentBgColor || currentBgImage === 'none') {
                savedBackgroundColor = currentBgColor || '';
                savedBackgroundImage = currentBgImage || '';
            } else {
                // It's the default CSS gradient, mark as null
                savedBackgroundColor = null;
                savedBackgroundImage = null;
            }
            
            // Apply highlight class (CSS will handle the background with !important)
            stylingDemo.classList.add('highlight');
        }
        console.log('Highlight class toggled. Current classes:', stylingDemo.className);
        console.log('Has highlight:', stylingDemo.classList.contains('highlight'));
        console.log('Saved background color:', savedBackgroundColor);
        console.log('Saved background image:', savedBackgroundImage);
    });

    // Demonstrate classList methods
    console.log('Initial classes:', stylingDemo.className);
    stylingDemo.classList.add('demo-class');
    console.log('After add():', stylingDemo.className);
    stylingDemo.classList.remove('demo-class');
    console.log('After remove():', stylingDemo.className);

    // ============================================
    // TASK 4: Event Handling and Event Object
    // ============================================
    console.log('\n=== TASK 4: Event Handling and Event Object ===');

    const eventDemo = document.getElementById('event-demo');
    const keyboardInput = document.getElementById('keyboard-input');
    const eventType = document.getElementById('event-type');
    const eventTarget = document.getElementById('event-target');
    const eventKey = document.getElementById('event-key');

    function updateEventInfo(e) {
        eventType.textContent = e.type;
        eventTarget.textContent = e.target.tagName + (e.target.id ? '#' + e.target.id : '');
        if (e.key) {
            eventKey.textContent = e.key;
        }
        console.log('Event:', e.type, '| Target:', e.target, '| Key:', e.key || 'N/A');
    }

    // Using onclick (inline event handler - not recommended but demonstrated)
    eventDemo.onclick = function(e) {
        updateEventInfo(e);
        eventDemo.style.transform = 'scale(0.95)';
        setTimeout(() => {
            eventDemo.style.transform = 'scale(1)';
        }, 100);
    };

    // Using addEventListener (recommended approach)
    eventDemo.addEventListener('dblclick', function(e) {
        updateEventInfo(e);
        eventDemo.style.background = 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)';
        setTimeout(() => {
            eventDemo.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        }, 500);
    });

    eventDemo.addEventListener('mouseover', function(e) {
        updateEventInfo(e);
        eventDemo.style.transform = 'scale(1.05)';
    });

    eventDemo.addEventListener('mouseout', function(e) {
        updateEventInfo(e);
        eventDemo.style.transform = 'scale(1)';
    });

    keyboardInput.addEventListener('keydown', function(e) {
        updateEventInfo(e);
        console.log('Key pressed:', e.key, '| Code:', e.code);
    });

    // ============================================
    // TASK 5: Dynamic Element Creation and Removal
    // ============================================
    console.log('\n=== TASK 5: Dynamic Element Creation and Removal ===');

    const newItemInput = document.getElementById('new-item-input');
    const addItemBtn = document.getElementById('add-item-btn');
    const dynamicList = document.getElementById('dynamic-list');

    function createListItem(text) {
        // Using createElement
        const li = document.createElement('li');
        li.textContent = text + ' ';

        // Create delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', function() {
            // Method 1: Using remove() (modern approach)
            li.remove();
            console.log('Item removed using remove()');
        });

        li.appendChild(deleteBtn);
        return li;
    }

    addItemBtn.addEventListener('click', function() {
        const text = newItemInput.value.trim();
        if (text) {
            const newItem = createListItem(text);
            // Using appendChild
            dynamicList.appendChild(newItem);
            newItemInput.value = '';
            console.log('New item added:', text);
        }
    });

    // Allow Enter key to add item
    newItemInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addItemBtn.click();
        }
    });

    // Add delete functionality to existing items
    const existingDeleteBtns = document.querySelectorAll('#dynamic-list .delete-btn');
    existingDeleteBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Method 2: Using removeChild (traditional approach)
            const parent = btn.parentElement;
            parent.parentElement.removeChild(parent);
            console.log('Item removed using removeChild()');
        });
    });

    // ============================================
    // TASK 6: DOM Traversing
    // ============================================
    console.log('\n=== TASK 6: DOM Traversing ===');

    const middleItem = document.getElementById('middle-item');
    const traverseBtn = document.getElementById('traverse-btn');
    const traverseResults = document.getElementById('traverse-results');

    traverseBtn.addEventListener('click', function() {
        const results = [];
        
        // parentElement
        const parent = middleItem.parentElement;
        results.push('parentElement: ' + parent.tagName + '#' + parent.id);

        // children
        const children = parent.children;
        results.push('children (count): ' + children.length);
        results.push('children (HTMLCollection): ' + Array.from(children).map(c => c.textContent.trim()).join(', '));

        // firstElementChild
        const firstChild = parent.firstElementChild;
        results.push('firstElementChild: ' + firstChild.textContent.trim());

        // lastElementChild
        const lastChild = parent.lastElementChild;
        results.push('lastElementChild: ' + lastChild.textContent.trim());

        // nextElementSibling
        const nextSibling = middleItem.nextElementSibling;
        results.push('nextElementSibling: ' + (nextSibling ? nextSibling.textContent.trim() : 'null'));

        // previousElementSibling
        const prevSibling = middleItem.previousElementSibling;
        results.push('previousElementSibling: ' + (prevSibling ? prevSibling.textContent.trim() : 'null'));

        // Display results
        traverseResults.innerHTML = '<pre>' + results.join('\n') + '</pre>';

        // Log to console
        console.log('=== DOM Traversing Results ===');
        results.forEach(result => console.log(result));
        console.log('Parent element:', parent);
        console.log('Children collection:', children);
        console.log('First child:', firstChild);
        console.log('Last child:', lastChild);
        console.log('Next sibling:', nextSibling);
        console.log('Previous sibling:', prevSibling);
    });

    // ============================================
    // TASK 7: Form Handling and Validation
    // ============================================
    console.log('\n=== TASK 7: Form Handling and Validation ===');

    const validationForm = document.getElementById('validation-form');
    const nameInput = document.getElementById('name-input');
    const emailInput = document.getElementById('email-input');
    const passwordInput = document.getElementById('password-input');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const passwordError = document.getElementById('password-error');
    const formSuccess = document.getElementById('form-success');

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function validateName() {
        const name = nameInput.value.trim();
        if (name === '') {
            nameError.textContent = 'Name is required';
            nameInput.classList.add('error');
            return false;
        } else {
            nameError.textContent = '';
            nameInput.classList.remove('error');
            return true;
        }
    }

    function validateEmail() {
        const email = emailInput.value.trim();
        if (email === '') {
            emailError.textContent = 'Email is required';
            emailInput.classList.add('error');
            return false;
        } else if (!emailRegex.test(email)) {
            emailError.textContent = 'Invalid email format';
            emailInput.classList.add('error');
            return false;
        } else {
            emailError.textContent = '';
            emailInput.classList.remove('error');
            return true;
        }
    }

    function validatePassword() {
        const password = passwordInput.value;
        if (password === '') {
            passwordError.textContent = 'Password is required';
            passwordInput.classList.add('error');
            return false;
        } else if (password.length < 6) {
            passwordError.textContent = 'Password must be at least 6 characters';
            passwordInput.classList.add('error');
            return false;
        } else {
            passwordError.textContent = '';
            passwordInput.classList.remove('error');
            return true;
        }
    }

    // Real-time validation
    nameInput.addEventListener('blur', validateName);
    nameInput.addEventListener('input', function() {
        if (nameInput.classList.contains('error')) {
            validateName();
        }
    });

    emailInput.addEventListener('blur', validateEmail);
    emailInput.addEventListener('input', function() {
        if (emailInput.classList.contains('error')) {
            validateEmail();
        }
    });

    passwordInput.addEventListener('blur', validatePassword);
    passwordInput.addEventListener('input', function() {
        if (passwordInput.classList.contains('error')) {
            validatePassword();
        }
    });

    // Form submission
    validationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();

        if (isNameValid && isEmailValid && isPasswordValid) {
            formSuccess.textContent = 'Form submitted successfully! Name: ' + nameInput.value + ', Email: ' + emailInput.value;
            formSuccess.classList.add('show');
            console.log('Form submitted successfully');
            console.log('Form data:', {
                name: nameInput.value,
                email: emailInput.value,
                password: '***'
            });
            
            // Reset form after 3 seconds
            setTimeout(() => {
                validationForm.reset();
                formSuccess.classList.remove('show');
            }, 3000);
        } else {
            formSuccess.classList.remove('show');
            console.log('Form validation failed');
        }
    });

    // ============================================
    // TASK 8: Mini DOM Project - ToDo List Application
    // ============================================
    console.log('\n=== TASK 8: ToDo List Application ===');

    const todoInput = document.getElementById('todo-input');
    const addTodoBtn = document.getElementById('add-todo-btn');
    const todoList = document.getElementById('todo-list');
    const totalCount = document.getElementById('total-count');
    const completedCount = document.getElementById('completed-count');
    const pendingCount = document.getElementById('pending-count');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const clearCompletedBtn = document.getElementById('clear-completed-btn');

    let todos = [];
    let currentFilter = 'all';

    // Load todos from localStorage if available
    function loadTodos() {
        const savedTodos = localStorage.getItem('todos');
        if (savedTodos) {
            todos = JSON.parse(savedTodos);
            renderTodos();
        }
    }

    // Save todos to localStorage
    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    // Update statistics
    function updateStats() {
        const total = todos.length;
        const completed = todos.filter(todo => todo.completed).length;
        const pending = total - completed;

        totalCount.textContent = total;
        completedCount.textContent = completed;
        pendingCount.textContent = pending;
    }

    // Create todo item element
    function createTodoElement(todo) {
        const li = document.createElement('li');
        li.className = 'todo-item';
        if (todo.completed) {
            li.classList.add('completed');
        }
        li.dataset.id = todo.id;

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = todo.completed;
        checkbox.addEventListener('change', function() {
            toggleTodo(todo.id);
        });

        const textSpan = document.createElement('span');
        textSpan.className = 'todo-item-text';
        textSpan.textContent = todo.text;

        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'todo-item-actions';

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-todo-btn';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', function() {
            deleteTodo(todo.id);
        });

        actionsDiv.appendChild(deleteBtn);
        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(actionsDiv);

        return li;
    }

    // Render todos based on current filter
    function renderTodos() {
        todoList.innerHTML = '';

        let filteredTodos = todos;
        if (currentFilter === 'completed') {
            filteredTodos = todos.filter(todo => todo.completed);
        } else if (currentFilter === 'pending') {
            filteredTodos = todos.filter(todo => !todo.completed);
        }

        filteredTodos.forEach(todo => {
            const todoElement = createTodoElement(todo);
            todoList.appendChild(todoElement);
        });

        updateStats();
    }

    // Add new todo
    function addTodo() {
        const text = todoInput.value.trim();
        if (text) {
            const newTodo = {
                id: Date.now(),
                text: text,
                completed: false
            };
            todos.push(newTodo);
            saveTodos();
            renderTodos();
            todoInput.value = '';
            console.log('Todo added:', newTodo);
        }
    }

    // Toggle todo completion
    function toggleTodo(id) {
        const todo = todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            saveTodos();
            renderTodos();
            console.log('Todo toggled:', todo);
        }
    }

    // Delete todo
    function deleteTodo(id) {
        todos = todos.filter(t => t.id !== id);
        saveTodos();
        renderTodos();
        console.log('Todo deleted:', id);
    }

    // Clear completed todos
    function clearCompleted() {
        todos = todos.filter(todo => !todo.completed);
        saveTodos();
        renderTodos();
        console.log('Completed todos cleared');
    }

    // Filter todos
    function setFilter(filter) {
        currentFilter = filter;
        filterBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.filter === filter) {
                btn.classList.add('active');
            }
        });
        renderTodos();
        console.log('Filter changed to:', filter);
    }

    // Event listeners
    addTodoBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTodo();
        }
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            setFilter(btn.dataset.filter);
        });
    });

    clearCompletedBtn.addEventListener('click', clearCompleted);

    // Initialize
    loadTodos();
    renderTodos();

    console.log('All tasks initialized successfully!');
});

