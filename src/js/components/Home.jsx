

      {}import React, { useEffect, useState } from "react";

const username = "Dariel_Escobar";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const createUser = async () => {
    try {
      await fetch(`https://playground.4geeks.com/todo/users/${username}`, {
        method: "POST"
      });
    } catch (error) {
      console.log(error);
    }
  };

  const getTodos = async () => {
    try {
      const res = await fetch(
        `https://playground.4geeks.com/todo/users/${username}`
      );
      const data = await res.json();
      setTodos(data.todos || []);
    } catch (error) {
      console.log(error);
    }
  };

  const addTodo = async (label) => {
    if (label.trim() === "") return;

    try {
      await fetch(`https://playground.4geeks.com/todo/todos/${username}`, {
        method: "POST",
        body: JSON.stringify({
          label: label,
          is_done: false
        }),
        headers: {
          "Content-Type": "application/json"
        }
      });

      await getTodos();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await fetch(`https://playground.4geeks.com/todo/todos/${id}`, {
        method: "DELETE"
      });

      getTodos();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteAllTodos = async () => {
    try {
      await fetch(`https://playground.4geeks.com/todo/users/${username}`, {
        method: "DELETE"
      });

      await createUser();
      setTodos([]);
    } catch (error) {
      console.log(error);
    }
  };

 useEffect(() => {
  const init = async () => {
    await createUser();
    await getTodos();
  };

  init();
}, []);
  return (
    <div className="container"style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>TODO LIST</h1>
      <input
        type="text"
        placeholder="Add Task..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            addTodo(inputValue);
            setInputValue("");
          }
        }}
      />

      {}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo) => (
          <li key={todo.id} style={{ margin: "10px 0" }}>
            {todo.label}
            <button
              onClick={() => deleteTodo(todo.id)}
              style={{ marginLeft: "10px" }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>

      {}
      <p>{todos.length} Task</p>

      {}
      <button onClick={deleteAllTodos}>
       Delete all
      </button>
    </div>
  );
};

export default App;






// import React from "react";

// //include images into your bundle
// import rigoImage from "../../img/rigo-baby.jpg";

// //create your first component
// const Home = () => {
// 	return (
// 		<div className="text-center">
            

// 			<h1 className="text-center mt-5">Hello Rigo!</h1>
// 			<p>
// 				<img src={rigoImage} />
// 			</p>
// 			<a href="#" className="btn btn-success">
// 				If you see this green button... bootstrap is working...
// 			</a>
// 			<p>
// 				Made by{" "}
// 				<a href="http://www.4geeksacademy.com">4Geeks Academy</a>, with
// 				love!
// 			</p>
// 		</div>
// 	);
// };

// export default Home;