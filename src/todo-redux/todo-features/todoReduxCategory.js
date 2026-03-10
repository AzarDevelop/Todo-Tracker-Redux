import { useDispatch, useSelector } from "react-redux";
import TodoReduxCard from "./todoReduxCard";
import { useState } from "react";
import { handleOnDrop } from "../reducerSlice/todoSlicer";

export default function TodoReduxCategory({category, isDraggedOver}) {

  // tasklist from Store using useSelector
  const {taskList} = useSelector(state=> state.todos);

  // dispatch hooks
  const dispatch = useDispatch();

  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move'
    setIsDragOver(true);
  }

    const handleDragLeave = (e) => {
      e.preventDefault();
      if(!e.currentTarget.contains(e.relatedTarget)){
        setIsDragOver(false);
      }
    }

    const handleDrop = (e) => {
      e.preventDefault();
      setIsDragOver(false);
      dispatch(handleOnDrop(category));
    }

    const taskCategory = taskList.map((task, taskIndex) => {
        return (
        task.state === category && (
            <div key={`task-${taskIndex}`}>
            {task.lists.map((list, index) => {
                return (
                <TodoReduxCard
                    key={`list-${task.id}-${list.id || index}`}
                    list={list}
                    category={category}
                    taskId={task.id}
                />
                );
            })}
            </div>
        )
        );
    });
    

  return (
    <div
      className={`dropZone ${isDragOver? 'dragOver':''} ${isDraggedOver? 'canDrop':''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {taskCategory}

      {isDragOver && (
        <div className="dropIndicator">
          <span>Drop here to move to category</span>
        </div>
      )}
    </div>
  )
}
