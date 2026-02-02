import React, { useState } from "react";
import axios from "axios";

function TaskList({ tasks, onTaskUpdated, onTaskDeleted }) {
  const [editing, setEditing] = useState(null);
  const [editData, setEditData] = useState({});

  const handleEdit = (task) => {
    setEditing(task._id);
    setEditData(task);
  };

  const handleChange = (e) => setEditData({ ...editData, [e.target.name]: e.target.value });

  const saveEdit = async () => {
    await axios.put(`http://localhost:5000/api/tasks/${editing}`, editData);
    setEditing(null);
    onTaskUpdated();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`);
    onTaskDeleted();
  };

  return (
    <table border="1" width="100%" style={{ textAlign: "center" }}>
      <thead>
        <tr>
          <th>Title</th>
          <th>Due Date</th>
          <th>Priority</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((t) =>
          editing === t._id ? (
            <tr key={t._id}>
              <td>
                <input name="title" value={editData.title} onChange={handleChange} />
              </td>
              <td>
                <input
                  type="date"
                  name="dueDate"
                  value={editData.dueDate.split("T")[0]}
                  onChange={handleChange}
                />
              </td>
              <td>
                <select name="priority" value={editData.priority} onChange={handleChange}>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </td>
              <td>
                <select name="status" value={editData.status} onChange={handleChange}>
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
              </td>
              <td>
                <button onClick={saveEdit}>Save</button>
                <button onClick={() => setEditing(null)}>Cancel</button>
              </td>
            </tr>
          ) : (
            <tr key={t._id}>
              <td>{t.title}</td>
              <td>{new Date(t.dueDate).toLocaleDateString()}</td>
              <td>{t.priority}</td>
              <td>{t.status}</td>
              <td>
                <button onClick={() => handleEdit(t)}>Edit</button>
                <button onClick={() => deleteTask(t._id)}>Delete</button>
              </td>
            </tr>
          )
        )}
      </tbody>
    </table>
  );
}

export default TaskList;
