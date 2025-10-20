// src/components/ListTask.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setFilter } from "../redux/taskSlice";
import Task from "./Task";

const ListTask = () => {
  const { tasks, filter } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const filteredTasks =
    filter === "done"
      ? tasks.filter((t) => t.isDone)
      : filter === "not"
      ? tasks.filter((t) => !t.isDone)
      : tasks;

  return (
    <div className="list-task">
      <div className="filters">
        <button onClick={() => dispatch(setFilter("all"))}>All</button>
        <button onClick={() => dispatch(setFilter("done"))}>Done</button>
        <button onClick={() => dispatch(setFilter("not"))}>Not Done</button>
      </div>

      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
};

export default ListTask;
