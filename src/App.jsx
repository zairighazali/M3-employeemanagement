import AddEmployee from "./AddEmployee";

function App() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1>Employee Management</h1>
      <AddEmployee />
    </div>
  );
}

export default App;
