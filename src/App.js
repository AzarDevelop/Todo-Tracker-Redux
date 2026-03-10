import { BrowserRouter, Route, Routes } from 'react-router-dom';
import TodoReactIndex from './todo-react/todoReactIndex';
import TodoReduxHome from './todo-redux/todoReduxHome';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path='/todoReact' element={<TodoReactIndex/>}/>
          <Route path='/todoRedux' element={<TodoReduxHome/>}/>
        </Routes>
      </BrowserRouter>
      {/* <TodoReactIndex /> */}
    </div>
  );
}

export default App;
