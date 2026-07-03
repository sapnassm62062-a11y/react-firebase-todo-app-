import { useEffect, useState } from "react";
import { signOut } from "firebase/auth";
import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  updateDoc,
  doc,
  query,
  where,
} from "firebase/firestore";

import { auth, db } from "../firebase/firebase";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import QuoteCard from "../components/QuoteCard";
import TodoForm from "../components/TodoForm";
import TodoItem from "../components/TodoItem";

import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const [todos, setTodos] = useState([]);

  useEffect(() => {
    if (!currentUser) return;

    const q = query(
      collection(db, "todos"),
      where("uid", "==", currentUser.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setTodos(data);
    });

    return () => unsubscribe();
  }, [currentUser]);

  const addTodo = async (title, description) => {
    await addDoc(collection(db, "todos"), {
      uid: currentUser.uid,
      title,
      description,
      completed: false,
      createdAt: new Date(),
    });
  };

  const deleteTodo = async (id) => {
    await deleteDoc(doc(db, "todos", id));
  };

  const toggleComplete = async (todo) => {
    await updateDoc(doc(db, "todos", todo.id), {
      completed: !todo.completed,
    });
  };

  const editTodo = async (todo) => {
    const newTitle = prompt("Edit Title", todo.title);

    if (newTitle === null) return;

    const newDescription = prompt(
      "Edit Description",
      todo.description
    );

    if (newDescription === null) return;

    await updateDoc(doc(db, "todos", todo.id), {
      title: newTitle,
      description: newDescription,
    });
  };

  const logout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <div className="dashboard">

      <Sidebar logout={logout} />

      <div className="main-content">

        <Navbar email={currentUser?.email} />

        <QuoteCard />

        <TodoForm addTodo={addTodo} />

        <div className="todo-container">

          {todos.length === 0 ? (

            <div className="empty">

              <h2>No Tasks Found</h2>

              <p>Add your first task.</p>

            </div>

          ) : (

            todos.map((todo) => (

              <TodoItem
                key={todo.id}
                todo={todo}
                deleteTodo={deleteTodo}
                toggleComplete={toggleComplete}
                editTodo={editTodo}
              />

            ))

          )}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;