export interface Ideas {
  id: number
  user_id?: number
  name: string
  emoji: string
  title: string
  description_short: string
  description_long: string
  difficulty: number
  votes: number
  comments: number
}