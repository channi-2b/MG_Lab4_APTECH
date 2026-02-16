import './EventCard.css'

type EventProps = {
    eventName: string;
    venue: string;
    date: string;
    organizer: string;
    capacity: number;
    registeredStudents: string[];
};

function EventCard({ eventName, venue, date, organizer, capacity, registeredStudents}: EventProps) {

    return (
      <>
            <strong>{eventName}</strong> <br />
            {venue} <br />
            {date} <br />
            {organizer} <br />
            {capacity} <br />
            {registeredStudents.map((students, index) => (
            <li key={index}>{students}</li>))}
      </>
    )
  }
  
export default EventCard
  