import { Timer } from './Timer.jsx';
import { CrazyShowcase, MicroTileWall } from './CrazyComponents.jsx';
import './App.css';

function App() {
  function addTimer() {}

  return (
    <div id="main">
      <button onClick={addTimer}>Add Timer</button>
      <Timer time={{ hours: '00', minutes: '00', seconds: '00' }}></Timer>
      <CrazyShowcase />
      <MicroTileWall />
    </div>
  );
}

export default App;
