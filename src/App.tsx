import VirtualizedTable from './components/VirtualizedTable';
import ParentComponent from './components/ParentComponent';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>List of Users</h1>
        <ParentComponent />
      </header>
      <div className="app-content">
        <main className="table-container">
          <VirtualizedTable />
        </main>
      </div>
    </div>
  );
}

export default App;