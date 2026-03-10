import { useContext, useEffect, useState } from "react";
import TodoReactCard from "./TodoReactCard";
import { TaskDataContext } from "./todoReactIndex";


export default function TodoReactCategory({category, isDraggedOver}) {
    // useContext, import the task data list.
    const {taskList, handleOnDrop} = useContext(TaskDataContext);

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
        handleOnDrop(category);
    }

    const taskCategory = taskList.map((task, taskIndex) => {
        return (
        task.state === category && (
            <div key={`task-${taskIndex}`}>
            {task.lists.map((list, index) => {
                return (
                <TodoReactCard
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
  );
}
