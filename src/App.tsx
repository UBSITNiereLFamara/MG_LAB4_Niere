import "./App.css";

type StudentListProps = {
  students: string[];
};

type EventProps = {
  eventName: string;
  venue: string;
  date: string;
  organizer: string;
  capacity: number;
  registeredStudents: string[];
};

const StudentList = ({ students }: StudentListProps) => (
  <ul>
    {students.map((student, index) => (
      <li key={index}> {student}</li>
    ))}
  </ul>
);

const EventCard = ({
  eventName,
  venue,
  date,
  organizer,
  capacity,
  registeredStudents,
}: EventProps) => (
  <section>
    <h3>{eventName}</h3>
    <p><strong>Venue:</strong> {venue}</p>
    <p><strong>Date:</strong> {date}</p>
    <p><strong>Organizer:</strong> {organizer}</p>
    <p><strong>Capacity:</strong> {capacity}</p>
   
    <h4>Registered Students ({registeredStudents.length})</h4>
    <StudentList students={registeredStudents} />
  </section>
);


const  App= () => {
  const events: EventProps[] = [
    {
      eventName: "Training Camp ",
      venue: "Main Auditorium",
      date: "March 15, 2025",
      organizer: "College of Engineering",
      capacity: 200,
      registeredStudents: ["Maju", "Jet", "Rod",],
    },
    {
      eventName: "Meeting for Something",
      venue: "Conference Room B",
      date: "April 02, 2025",
      organizer: "Student Council",
      capacity: 50,
      registeredStudents: ["Erika", "Malyn", "Romeo"],
    },
    {
      eventName: "Sports Fest",
      venue: "University Oval",
      date: "May 20, 2025",
      organizer: "Athletics Department",
      capacity: 250,
      registeredStudents: ["Bayo", "Baroy", "Niere", "Montances", "Ayeesha"],
    },
  ];

  return (
    <>
      <header>
        <h1>University Event Registration Dashboard</h1>
      </header>
     
      <main>
        <h2>Event List</h2>
        {events.map((event) => (
          <EventCard key={event.eventName} {...event} />
        ))}
      </main>
    </>
  );
};

export default App;