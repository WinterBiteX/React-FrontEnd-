import Player from './components/Player.jsx';
import { TimerChallenge } from './components/TimeChallenge.jsx';

function App() {
  return (
    <>
      <Player />
      <div id="challenges">
        <TimerChallenge title={"easy"} TargetTime={1}/>
        <TimerChallenge title={"Intermediate"} TargetTime={5}/>
        <TimerChallenge title={"Expert"} TargetTime={10}/>
        <TimerChallenge title={"pro"} TargetTime={15}/>
      </div>
    </>
  );
}

export default App;
