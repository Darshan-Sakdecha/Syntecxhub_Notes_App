import React, { useEffect, useRef, useState } from 'react'

function App() {

  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes])

  useEffect(() => {
    inputRef.current?.focus();
  }, [editIndex]);

  // Add or Edit note :
  const handleAdd = () => {
    if (!input.trim()) return;

    if (editIndex !== null) {
      const updateNotes = [...notes];
      updateNotes[editIndex] = input;
      setNotes(updateNotes);
      setEditIndex(null);
    }
    else {
      setNotes([...notes, input]);
    }

    setInput("");
    inputRef.current.focus();
  }

  // Edit note : 
  const handleEdit = (index) => {
    setInput(notes[index])
    setEditIndex(index)
    inputRef.current.focus();
  }

  // Delete note :
  const handleDelete = (index) => {
    setNotes(notes.filter((note, i) => i !== index));
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-4">Notes App</h1>

        {/* Input */}
        <div className="flex gap-2 mb-4">
          <input
            ref={inputRef}
            type="text"
            className="flex-1 border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            placeholder="Enter note..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            onClick={handleAdd}
            className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600"
          >
            {editIndex !== null ? "Update" : "Add"}
          </button>
        </div>

        {/* Notes List */}
        <ul className="space-y-3">
          {notes.map((note, index) => (
            <li
              key={index}
              className="bg-gray-50 shadow p-3 rounded-xl flex justify-between items-center"
            >
              <span>{note}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(index)}
                  className="bg-yellow-400 text-white px-3 py-1 rounded-lg hover:bg-yellow-500"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(index)}
                  className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
