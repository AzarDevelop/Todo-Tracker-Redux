import React, { useContext, useState } from "react";
import { TaskDataContext } from "./todoReactIndex";

const colors = [
    {type:'Ready', color:'#707879'},
    {type:'inProgress', color:'#ff5e00'},
    {type:'Review', color:'#dab800'},
    {type:'Done', color:'green'}
]

export default function TodoReactCard({list, category, taskId}) {

    const {handleDragStart, handleDragEnd,  updateTaskStatus} = useContext(TaskDataContext);

    const cardStateHandle = colors.map((col, indx)=>{
        return col.type===category && <span key={indx} style={{color:col.color}}>{category}</span>
    })

    const [isDragging, setIsDragging] = useState(false);

    const EventDragStart = (e) => {
        setIsDragging(true);
        handleDragStart(taskId, list);

        // set the datatransfer /  drag effect
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/html', e.target.outerHTML);

        setTimeout(()=>{
            e.target.style.opacity = '0.5';
        })
    }

    const EventDragEnd = (e) => {
        setIsDragging(false);
        e.target.style.opacity = '';
        handleDragEnd();
    }

    const handleCheckboxChange = (e)=>{
        const newStatus = e.target.checked;
        updateTaskStatus(taskId, list.id, newStatus);
    }

  return (
    <div
      className={`itemCard ${isDragging? 'dragging':''} `}
      draggable
      onDragStart={EventDragStart}
      onDragEnd={EventDragEnd}
    >
      <div className="dragHandle">⋮⋮</div>
      <input type="checkbox" name={list.title} checked={list.isStatus || false}
        onChange={handleCheckboxChange} 
        onClick={(e) => e.stopPropagation()} 
      />
      <div className="itemTitle">{list.title}</div>
      <div className="description">{list.description}</div>
      <div className="cardState">State: {cardStateHandle}</div>
    </div>
  );
}
