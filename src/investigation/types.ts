export interface Line { who: string; text: string; show?: string }
export interface Evidence { item: string; kind: 'lab' | 'photo'; seconds: number; trait: string; found: string; report: string }
export interface Suspect { id: string; role: string; age: number; traits: string[]; talk: Line[] }
export interface CaseDef {
  id: string; title: string; victim: string; weapon: string; scene: string; /** Yapboz görseli */ photo: string
  targetsPerRound: number; /** Yeri sabit olan, yalnız ilk turda görünen kurban */
  body: { id: string; width: number; x: number; y: number }
  items: { id: string; width: number }[]; spots: { x: number; y: number }[]
  evidence: Evidence[]; traits: Record<string, string>; suspects: Suspect[]; killer: string
  intro: Line[]; confession: Line[]
  solveReward: number; wrongPenalty: number; minReward: number
}
