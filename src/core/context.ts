// Ayrı dosyada: geliştirme sırasında sıcak yenileme context'i ikiye bölmesin.
import { createContext, type Dispatch } from 'react'
import type { Action, GameState } from './state.ts'
export const GameCtx = createContext<{ state: GameState; dispatch: Dispatch<Action> } | null>(null)
