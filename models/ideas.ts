export interface Ideas {
  id: number
  user_id?: number
  name: string
  title: string
  description_short: string
  description_long: string
}

export interface IdeasStretch extends Ideas {
  emoji: string
  votes: number
  comments: number
  difficulty: number
}
