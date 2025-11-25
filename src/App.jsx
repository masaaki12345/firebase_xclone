import './App.css';
import SideBar from './components/sidebar/SideBar';
import Timeline from './components/timeline/Timeline';
import Widget from './components/widget/Widget';

function App() {
  return (
    <div className="app">
      <SideBar/>
      <Timeline/>
      <Widget />
    </div>
  );
}

export default App;
