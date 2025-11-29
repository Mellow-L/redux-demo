import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type TodoItemType = {
  id:string,
  title:string,
  isCompleted:boolean
} 
const INIT_STATE :TodoItemType[] = [
  {
    id:'000',
    title:'todo项',
    isCompleted:false
  },
  {
    id:'111',
    title:'todo项2',
    isCompleted:true
  },
  {
    id:'222',
    title:'todo项3',
    isCompleted:false
  },
]
export const todoListSlice = createSlice({
  name:'todolist',
  initialState:INIT_STATE,
  reducers:{
    addTodoItem(state:TodoItemType[], action:PayloadAction<TodoItemType>){
      return state.concat(action.payload)
    },
    removeTodoItem(state:TodoItemType[], action:PayloadAction<{id:string}>){
      const {id: removeId} = action.payload
      return state.filter(todoItem => todoItem.id !== removeId)
    },
    toggleIsCompleted(state:TodoItemType[], action:PayloadAction<{id:string}>){
      const {id:toggleId} = action.payload
      return state.map(todoItem=>{
        const { id, isCompleted } = todoItem
        if(id === toggleId)return {
          ...todoItem,
          isCompleted: !isCompleted
        }
        return todoItem
      })
    }
  }
})
export const { addTodoItem,removeTodoItem,toggleIsCompleted } = todoListSlice.actions

export default todoListSlice.reducer