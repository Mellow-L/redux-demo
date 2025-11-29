import { createSlice} from '@reduxjs/toolkit'

const INIT_STATE : number = 100

export const countSlice = createSlice({
  name:'count', // 1.模块名称
  initialState:INIT_STATE, // 2.state初始值
  reducers:{ // 3.对 state 的不同 action
    increase(state:number){
      return state+1 // 原来是根据action.type 来 switch
    },
    decrease(state:number){
      return state-1
    },
  }
})

export const {increase, decrease} = countSlice.actions // 对应 reducers 里面的两个

export default countSlice.reducer