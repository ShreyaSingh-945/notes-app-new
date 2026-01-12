import React, { useState } from 'react'


const App = () => {
   const [title, setTitle] = useState('')
   const [details,setDetails]=useState('')
   const[task,setTask]=useState([])
  const submitHandler = (e) => {
    e.preventDefault()
    const copyTask=[...task]
    copyTask.push({title,details})
   

    setTask(copyTask)
    console.log(copyTask);
    


    setTitle('')
    setDetails('')
  }
  const deleteNote=(idx)=>{
    const copyTask=[...task];
    copyTask.splice(idx,1);
    setTask(copyTask)
  }


  return (
    <div className='h-screen lg:flex bg-black text-white'>

      <form onSubmit={(e) => {
        submitHandler(e)
      }} className='flex gap-4 lg:w-1/2 flex-col items-start  p-10'>
        <h1 className='text-4xl font-bold'>Add Notes</h1>
        {/*PAHLA INPUT FOR HEADING*/}
        <input
          type="text"
          placeholder='Enter notes heading'
          className='px-5 w-full py-2 font-medium  border-2 outline-none rounded' value={title} 
          onChange={(e)=>{
            setTitle(e.target.value)
          }}
        />
        {/* DETAILED WALA INPUT*/}
        <textarea
          type="text"
          placeholder='Write details'
          className='px-5 w-full h-32 font-medium py-2 border-2 outline-none rounded'
          value={details}
          onChange={(e)=>{
            setDetails(e.target.value );
            
          }}
        />
        <button className='bg-white active: scale-95 font-medium  text-black px-5 w-full outline-none py-2 w-full rounded'>Write note</button>

      </form>
      <div className='lg:w-1/2 lg:border-l-2 p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start gap-5 mt-6 h-[90%]  overflow-auto'>
          {task.map(function(elem,idx){
            return <div key={idx} className='flex justify-between flex-col item-start relative h-52 w-40 p-4 text-black  rounded-xl bg-cover bg-[url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7qMZEJSG6vy2aOHZ7uuSF75vX7cOAgTl3sQ&s)]'>
              <div>
              <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
            <p className='mt-2 leading-tight font-medium text-sm text-gray-70'>{elem.details}</p> </div>
            <button onClick={deleteNote} className='w-full bg-red-500 active:scale-95 text-white py-1 text-xs rounded font-bold'>delete</button>
            </div>

          })}
        </div>
      </div>

    </div>
  )
}

export default App
