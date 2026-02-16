import EventCard from './EventCard'
import './App.css'

function App() {

  return (
    <>
        <h1>University Event Registration Dashboard</h1>
        <hr />
        <h2>Event List</h2>
        <EventCard
          eventName='Undergraduate Ball'
          venue='Crown Legacy Hotel'
          date='XX/XX/2026'
          organizer='Kim Hongjoong'
          capacity={300}
          registeredStudents={['Choi San', 'Song Min-gi', 'Kang Yeo-sang']}
        />
        <br />
        <EventCard
          eventName='Sports Fest'
          venue='Gymnasium'
          date='XX/XX/2026'
          organizer='Chan Bang'
          capacity={500}
          registeredStudents={['Seo Changbin', 'Hwang Hyunjin', 'Yang Jeong-in']}
        />
        <br />
        <EventCard
          eventName='Dance Competition'
          venue='Theater'
          date='XX/XX/2026'
          organizer='Yu Ji-min'
          capacity={30}
          registeredStudents={['Uchinaga Aeri', 'Kim Min-jeong', 'Ning Yizhuo']}
        />
    </>
  )
}

export default App
