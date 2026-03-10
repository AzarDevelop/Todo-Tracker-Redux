import { store } from './store/todoStore'
import { Provider } from 'react-redux'
import TodoReduxIndex from './todo-features/todoReduxIndex'

export default function TodoReduxHome() {
  return (
    <Provider store={store}>
        <TodoReduxIndex />
    </Provider>
  )
}
