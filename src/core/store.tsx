import { useContext, useEffect, useReducer, type ReactNode } from 'react'
import { GameCtx as Ctx } from './context.ts'
import { parseSave, reducer, SAVE_KEY } from './state.ts'

const load = () => { try { return parseSave(localStorage.getItem(SAVE_KEY)) } catch { return parseSave(null) } }

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, null, load)
  useEffect(() => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)) } catch { /* depolama kapalı: oyun kayıtsız sürer */ } }, [state])
  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>
}
export function useGame() {
  const c = useContext(Ctx)
  if (!c) throw new Error('GameProvider eksik')
  return c
}
