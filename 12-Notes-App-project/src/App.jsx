import React, { useState } from "react";

const App = () => {

  const [title, setTitle] = useState("")
  const [details, setDetails] = useState("")

  const [task, setTask] = useState([])


  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];

    copyTask.push({ title, details })
    setTask(copyTask)

    setTitle('')
    setDetails('')
  }

  const deleteNote = (idx) => {
    const copyTask = [...task];

    copyTask.splice(idx,1)
    setTask(copyTask)

  }

  return (
    <div class="h-screen lg:flex bg-black text-white">
      <form onSubmit={(e) => {
        submitHandler(e)
      }} className="flex gap-4 lg:w-1/2 items-start flex-col p-10">

        <h1 className="text-4xl font-bold">Add Notes</h1>
        {/* Pehle input for Heading */}
        <input
          type="Text"
          placeholder="Enter Notes Heading"
          className="px-5 py-2 w-full font-medium border-2 outline-none rounded"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
          }}
        ></input>

        {/* DETAILED WALA INPUT */}
        <textarea
          type="text"
          className="px-5 h-32 py-2 flex font-medium items-start w-full flex-row outline-none border-2 rounded"
          placeholder="Write Details Here"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value)
          }}
        ></textarea>

        <button className="bg-white active:scale-95 font-medium text-black outline-none w-full px-5 py-2 rounded">Add Notes</button>

      </form>

      <div className="lg:w-1/2 lg:border-l-2 p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start gap-5 mt-6 h-full overflow-auto">
          {task.map(function (elem, idx) {

            return <div key={idx} className="flex justify-between flex-col items-start relative h-52 w-40 bg-cover object-fill rounded-xl text-black pt-9 pb-5 px-4 bg-[url('https://imgs.search.brave.com/0URcI9QeB20KSXJcNsLG9ZSyWOYKDXMQXWO0HwVINbY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjQv/NTg0LzQ2Mi9zbWFs/bC9ibGFuay1zcGFj/ZS13aGl0ZS1zdGlj/a3ktbm90ZS1wbmcu/cG5n')] bg-white">
              <div>
                <h3 className="leading-tight text-lg font-bold" >{elem.title}</h3>
                <p className="mt-2 leading-tight text-xs font-semibold text-gray-600">{elem.details}</p>
              </div>
              <button onClick={() => {
                deleteNote(idx)
              }} className="w-full cursor-pointer active:scale-95 bg-red-600 py-1 text-xs font-bold rounded text-white">Delete</button>
            </div>
          })}
        </div>
      </div>

    </div>
  )
}

export default App