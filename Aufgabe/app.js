// 1. APPLICATION STATE

const state = {
    todos: JSON.parse(localStorage.getItem("viennaTodos")) || [],
    places: JSON.parse(localStorage.getItem("viennaPlaces")) || []
};


// 2. STATE ACCESSORS/MUTATORS FN'S

function saveTodos() {
    localStorage.setItem("viennaTodos", JSON.stringify(state.todos));
}

function savePlaces() {
    localStorage.setItem("viennaPlaces", JSON.stringify(state.places));
}


function addTodo(title) {
    state.todos.push({
        id: Date.now(),
        title,
        priority: 3
    });

    saveTodos();
}

function deleteTodo(id) {
    state.todos = state.todos.filter(t => t.id !== id);
    saveTodos();
}

function increasePriority(id) {
    const todo = state.todos.find(t => t.id === id);
    if (todo && todo.priority < 5) {
        todo.priority++;
        saveTodos();
    }
}

function decreasePriority(id) {
    const todo = state.todos.find(t => t.id === id);
    if (todo && todo.priority > 1) {
        todo.priority--;
        saveTodos();
    }
}



function addPlace(name, description, category) {
    state.places.push({
        id: crypto.randomUUID(),
        name,
        description,
        category
    });

    savePlaces();
}

function deletePlace(id) {
    state.places = state.places.filter(p => p.id !== id);
    savePlaces();
}


// 3. DOM Node Refs

const todoInput = document.querySelector("#todoInput");
const addTodoBtn = document.querySelector("#addTodoBtn");
const todoList = document.querySelector("#todoList");

const placeName = document.querySelector("#placeName");
const placeDescription = document.querySelector("#placeDescription");
const placeCategory = document.querySelector("#placeCategory");
const addPlaceBtn = document.querySelector("#addPlaceBtn");

const userPlaces = document.querySelector("#userPlaces");


// 4. DOM Node Creation Fn's

function createTodoNode(todo) {

    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = `${todo.title} (Priorität: ${todo.priority})`;

    const up = document.createElement("button");
    up.textContent = "⬆";

    const down = document.createElement("button");
    down.textContent = "⬇";

    const del = document.createElement("button");
    del.textContent = "🗑";

    up.disabled = todo.priority >= 5;
    down.disabled = todo.priority <= 1;

    up.onclick = () => {
        increasePriority(todo.id);
        renderTodos();
    };

    down.onclick = () => {
        decreasePriority(todo.id);
        renderTodos();
    };

    del.onclick = () => {
        if (confirm("Ziel wirklich löschen?")) {
            deleteTodo(todo.id);
            renderTodos();
        }
    };

    li.append(text, down, up, del);

    return li;
}

function createPlaceNode(place) {

    const article = document.createElement("article");

    const title = document.createElement("h3");
    title.textContent = place.name;

    const desc = document.createElement("p");
    desc.textContent = place.description;

    const cat = document.createElement("p");
    cat.textContent = "Kategorie: " + place.category;

    const del = document.createElement("button");
    del.textContent = "🗑";

    del.onclick = () => {
        if (confirm("Ort löschen?")) {
            deletePlace(place.id);
            renderPlaces();
        }
    };

    article.append(title, desc, cat, del);

    return article;
}


// 5. RENDER FN

function renderTodos() {

    todoList.innerHTML = "";

    const sorted = [...state.todos]
        .sort((a, b) => b.priority - a.priority);

    sorted.forEach(todo => {
        todoList.appendChild(createTodoNode(todo));
    });
}

function renderPlaces() {

    userPlaces.innerHTML = "";

    state.places.forEach(place => {
        userPlaces.appendChild(createPlaceNode(place));
    });
}


// 6. EVENT HANDLERS

function handleAddTodo() {

    const value = todoInput.value.trim();

    if (!value) return;

    addTodo(value);

    todoInput.value = "";

    renderTodos();
}

function handleAddPlace() {

    const name = placeName.value.trim();
    const desc = placeDescription.value.trim();
    const cat = placeCategory.value;

    if (!name || !desc) return;

    addPlace(name, desc, cat);

    placeName.value = "";
    placeDescription.value = "";

    renderPlaces();
}


// 7. INIT BINDINGS

addTodoBtn.addEventListener("click", handleAddTodo);

todoInput.addEventListener("keydown", e => {
    if (e.key === "Enter") handleAddTodo();
});

addPlaceBtn.addEventListener("click", handleAddPlace);


// 8. INITIAL RENDER

renderTodos();
renderPlaces();