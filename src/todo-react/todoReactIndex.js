import { createContext, useCallback, useState } from "react";
import TodoReactCategory from "./TodoReactCategory";
import todoData from '../data/todo-list-data.json';
import './todoReact.css';

// create context API for global state
export const TaskDataContext = createContext()

export default function TodoReactIndex() {
    const [taskList, setTaskList] = useState(todoData.tasks);
    const [DragItem, setDragItem] = useState(null);

    const handleDragStart = (taskId, listItem) =>{
        setDragItem({taskId, listItem});
        console.log('dragged item', {taskId, listItem})
    }

    const handleDragEnd = useCallback(()=>{
        setTimeout(()=>{
            setDragItem(null);
        }, 2000)
    },[])

    const handleOnDrop = (newCategory)=>{
        console.log(newCategory, 'newCategory', !DragItem, DragItem);
        if (!DragItem) return;

        const {taskId, listItem} = DragItem;

        setTaskList(prevTask => {
            return prevTask.map((task)=>{

                console.log(task)

                // add the item into the new category
                if(task.state === newCategory){
                    const itemExits = task.lists.some(list => list.id === listItem.id)
                    // console.log(itemExits,'add the item')
                    if (!itemExits) return {...task, lists:[...task.lists, {...listItem}]}
                }

                // remove the item from the current category
                if(task.id === taskId){
                    const updatedLists = task.lists.filter(list => list.id !== listItem.id)
                    // console.log(updateTaskStatus,'add the item')
                    return {...task, lists:updatedLists}
                }

                return task
            })
        })
    }

    const updateTaskStatus = useCallback((taskId, listId, newStatus) => {
        setTaskList( prev =>
            prev.map(task =>
                task.id === taskId 
                ? {
                    ...task,
                    lists: task.lists.map(list => list.id===listId? {...list, isStatus: newStatus}: list)
                }: task
            )
        )
    },[])

    // const todoContextValue = useMemo({taskList, setTaskList, handleDragStart, handleDragEnd, handleOnDrop, updateTaskStatus},
    //     [taskList, setTaskList, handleDragStart, handleDragEnd, handleOnDrop, updateTaskStatus]
    // )

  return (
    <TaskDataContext.Provider value={{taskList, setTaskList, handleDragStart, handleDragEnd, handleOnDrop, updateTaskStatus}}>
        <div className="todoListContainer">
        {/* navBar */}
        <div className="todoListTitle">
            <h1>Todo List</h1>
        </div>

        {/* tasks */}
        <div className="todoListHandle">
            {/* Task Heading */}
            <div className="Task-items Heading">
            <div className="Ready Task-item header">Ready</div>
            <div className="inProgress Task-item header">inProgress</div>
            <div className="Review Task-item header">Review</div>
            <div className="Done Task-item header">Done</div>
            </div>

            <div className="Task-items content">
            <div className="Ready Task-item detailsContainer">
                <TodoReactCategory category="Ready" 
                isDraggedOver={DragItem && DragItem.listItem}/>
            </div>
            <div className="inProgress Task-item detailsContainer">
                <TodoReactCategory category="inProgress" 
                isDraggedOver={DragItem && DragItem.listItem}
                />
            </div>
            <div className="Review Task-item detailsContainer">
                <TodoReactCategory category="Review" 
                isDraggedOver={DragItem && DragItem.listItem}/>
            </div>
            <div className="Done Task-item detailsContainer">
                <TodoReactCategory category="Done" 
                isDraggedOver={DragItem && DragItem.listItem}/>
            </div>
            </div>
        </div>
        </div>
    </TaskDataContext.Provider>
  );
}
