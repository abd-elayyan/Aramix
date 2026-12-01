import Notes from "./components/notes";

const App = ({ notes }) => {
  return (
    <div>
      <h1>Notes</h1>
      <ul>
        {notes.map((n) => (
          <Notes key={n.id} note={n} />
        ))}

        {/* this function do the same as the above one and the (i) act like an index key for all iterations , but it is not recommended : 

        {notes.map((note, i) => (
          <li key={i}>{note.content}</li>
        ))}
       
       */}
      </ul>
    </div>
  );
};

export default App;
