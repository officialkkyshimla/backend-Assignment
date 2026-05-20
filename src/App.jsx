import { useState } from 'react'
import './App.css'

function App() {
  const [users, setUsers] = useState('')
  const data = [{
    "id": 1,
    "title": "Sunset Beach",
    "imageUrl": "https://picsum.photos/id/1015/600/400",
    "uploadedAt": "2026-05-12T14:32:10Z",
    "uploadedBy": "Aarav"
  },
  {
    "id": 2,
    "title": "Mountain View",
    "imageUrl": "https://picsum.photos/id/1016/600/400",
    "uploadedAt": "2026-03-08T09:12:45Z",
    "uploadedBy": "Priya"
  },
  {
    "id": 3,
    "title": "City Lights",
    "imageUrl": "https://picsum.photos/id/1011/600/400",
    "uploadedAt": "2026-01-25T20:44:30Z",
    "uploadedBy": "Rahul"
  },
  {
    "id": 4,
    "title": "Forest Trail",
    "imageUrl": "https://picsum.photos/id/1020/600/400",
    "uploadedAt": "2025-12-30T07:55:15Z",
    "uploadedBy": "Sneha"
  },
  {
    "id": 5,
    "title": "Ocean Waves",
    "imageUrl": "https://picsum.photos/id/1025/600/400",
    "uploadedAt": "2026-04-17T16:20:05Z",
    "uploadedBy": "Kiran"
  },
  {
    "id": 6,
    "title": "Golden Desert",
    "imageUrl": "https://picsum.photos/id/1002/600/400",
    "uploadedAt": "2026-02-10T11:18:50Z",
    "uploadedBy": "Ananya"
  },
  {
    "id": 7,
    "title": "Rainy Streets",
    "imageUrl": "https://picsum.photos/id/1035/600/400",
    "uploadedAt": "2025-11-19T22:01:40Z",
    "uploadedBy": "Vikram"
  },
  {
    "id": 8,
    "title": "Snow Peaks",
    "imageUrl": "https://picsum.photos/id/1040/600/400",
    "uploadedAt": "2026-05-01T05:49:12Z",
    "uploadedBy": "Meera"
  },
  {
    "id": 9,
    "title": "Calm River",
    "imageUrl": "https://picsum.photos/id/1043/600/400",
    "uploadedAt": "2026-03-21T13:27:55Z",
    "uploadedBy": "Rohan"
  },
  {
    "id": 10,
    "title": "Autumn Leaves",
    "imageUrl": "https://picsum.photos/id/1050/600/400",
    "uploadedAt": "2025-10-05T18:35:28Z",
    "uploadedBy": "Ishita"
  }
  ]
  const handleChange = (e) => {
    setUsers(e.target.value)
  }
  return (
    <div className="App">
      <h1>Assignment</h1>
      <label htmlFor="users">Select a Users:</label>
      <select id="users" value={users} onChange={handleChange}>
        <option value="Aarav">Aarav</option>
        <option value="Priya">Priya</option>
        <option value="Rahul">Rahul</option>
        <option value="Sneha">Sneha</option>
        <option value="Kiran">Kiran</option>
        <option value="Ananya">Ananya</option>
        <option value="Vikram">Vikram</option>
        <option value="Meera">Meera</option>
        <option value="Rohan">Rohan</option>
        <option value="Ishita">Ishita</option>
      </select>

      <div className='container'>
        {data.filter((item) => item.uploadedBy === users).map((item) => (
          <div key={item.id} className='card'>
            <img src={item.imageUrl} alt={item.title} />
            <h2>{item.title}</h2>
            <p>Uploaded At: {new Date(item.uploadedAt).toLocaleString()}</p>
            <p>Uploaded By: {item.uploadedBy}</p>
          </div>
        ))} 
      </div>
    </div>
  )

}

export default App
