
import { TreeTable } from './components/TreeTable/TreeTable';
import { sampleData } from './data/sampleData';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <TreeTable data={sampleData} />
    </div>
  );
}

export default App;