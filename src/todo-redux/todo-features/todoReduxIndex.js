import { useDispatch, useSelector } from "react-redux";
import TodoReduxCategory from "./todoReduxCategory";
import { handleDragStart } from "../reducerSlice/todoSlicer";


export default function TodoReduxIndex() {

    const {DragItem} = useSelector(state=> state.todos)
    const dispatch = useDispatch();


  return (
    <div className="todoListContainer">
        {/* navBar */}
        <div className="todoListTitle">
            <h1>Todo List</h1>
        </div>

        {/* tasks */}
        <div className="todoListHandle">
            {/* Task Heading */}
            <div className="Task-items Heading" onClick={()=>dispatch(handleDragStart({task:'task-1', list:'list-1'}))}>
                <div className="Ready Task-item header">Ready</div>
                <div className="inProgress Task-item header">inProgress</div>
                <div className="Review Task-item header">Review</div>
                <div className="Done Task-item header">Done</div>
            </div>

            <div className="Task-items content">
            <div className="Ready Task-item detailsContainer">
                <TodoReduxCategory category="Ready" 
                isDraggedOver={DragItem && DragItem.listItem}/>
            </div>
            <div className="inProgress Task-item detailsContainer">
                <TodoReduxCategory category="inProgress" 
                isDraggedOver={DragItem && DragItem.listItem}
                />
            </div>
            <div className="Review Task-item detailsContainer">
                <TodoReduxCategory category="Review" 
                isDraggedOver={DragItem && DragItem.listItem}/>
            </div>
            <div className="Done Task-item detailsContainer">
                <TodoReduxCategory category="Done" 
                isDraggedOver={DragItem && DragItem.listItem}/>
            </div>
            </div>
        </div>
    </div>
  )
}
