import { createSlice } from "@reduxjs/toolkit";
import todoData from "../../data/todo-list-data.json";

const todoInitialState = {
    taskList: todoData.tasks,
    DragItem: null
}

const todoSlicer = createSlice({
    name: "todo",
    initialState: todoInitialState,
    reducers:{
        handleDragStart:(state, action)=>{
            state.DragItem = action.payload;
            // console.log('dragged item', action.payload)
        },
        handleDragEnd:(state)=>{
            state.DragItem = null;
        },
        handleOnDrop:(state,action)=>{
            if (!state.DragItem) return;

            const {taskId, listItem} = state.DragItem;

            state.taskList = state.taskList.map(task=>{

                // add the item into the new category
                if(task.state === action.payload.newCategory){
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
        },
        updateTaskStatus:(state,action)=>{

            state.taskList = state.taskList.map(task =>{
                return task.id === action.payload.taskId 
                ? {
                    ...task,
                    lists: task.lists.map(list => 
                        list.id===action.payload.listId? 
                        {...list, isStatus: action.payload.newStatus}
                        : list
                    )
                }: task
            }
            )
        }
    }
})

export const {handleDragStart, handleDragEnd, handleOnDrop, updateTaskStatus} = todoSlicer.actions;

export default todoSlicer.reducer;
