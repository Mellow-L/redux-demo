import React,{type FC} from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { increase,decrease } from '../store/count'
import type { StateType } from '../store'

const Count:FC = () => {
  const count = useSelector<StateType>(state => state.count) as number
  // const count = useSelector<StateType,number>(state => state.count) 
  const dispatch = useDispatch()
  return (<>
    <p>count：{count}</p>
    <button onClick={()=>dispatch(increase())}>+</button>
    <button onClick={()=>dispatch(decrease())}>-</button>
  </>)
}

export default Count