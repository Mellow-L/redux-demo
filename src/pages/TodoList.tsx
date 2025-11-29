import React,{useState, type FC} from 'react'
import { addTodoItem, removeTodoItem, toggleIsCompleted, type TodoItemType } from '../store/todoList'
import { useDispatch, useSelector } from 'react-redux'
import type { StateType } from '../store'
import { nanoid } from '@reduxjs/toolkit'

const TodoList:FC = () => {
  const todoList = useSelector<StateType,TodoItemType[]>(state => state.todoList)
  const dispatch = useDispatch()
  const [newTodoItem,setNewTodoItem] = useState({
    id:'',
    title:'',
    isCompleted:false
  })
  function add(){
    if(!newTodoItem.title.trim())return 
    const item = {
      ...newTodoItem,
      id:nanoid(8)
    }
    dispatch(addTodoItem(item))
    setNewTodoItem({
      id:'',
      title:'',
      isCompleted:false
    })
  }
  return (
		<>
			<p>TODO LIST</p>
			<ul>
				{todoList.map((todoItem) => {
					const { id, title, isCompleted } = todoItem;
					return (
						<li
							key={id}
							style={{ textDecoration: isCompleted ? "line-through" : "" }}
						>
							{title}
							&nbsp;
							{!isCompleted && (
								<button onClick={() => dispatch(toggleIsCompleted({ id }))}>
									completed!
								</button>
							)}
							<button onClick={() => dispatch(removeTodoItem({ id }))}>
								删除
							</button>
						</li>
					);
				})}
			</ul>
			<input
				type="text"
				value={newTodoItem.title}
				onChange={(e) =>
					setNewTodoItem({ ...newTodoItem, title: e.target.value })
				}
			/>
			<button onClick={add}>新增 todo Item</button>
		</>
	);
}

export default TodoList