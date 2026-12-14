import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { loadHistory } from '../store/historySlice'

export function useRecords() {
  const dispatch = useAppDispatch()
  const history = useAppSelector(state => state.history)
  const { status } = history

  useEffect(() => {
    if (status === 'idle') void dispatch(loadHistory())
  }, [dispatch, status])

  return {
    ...history,
    loading: status === 'idle' || status === 'loading',
    retry: () => dispatch(loadHistory()),
  }
}
