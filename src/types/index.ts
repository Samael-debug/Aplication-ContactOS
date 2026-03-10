export interface Contact {
  id: number
  name: string
  username: string
  email: string
  phone: string
  website: string
  address: Address
  company: Company
  favorite?: boolean
  avatar?: string
}

export interface Address {
  street: string
  suite: string
  city: string
  zipcode?: string
  geo?: Geo
}

export interface Geo {
  lat: string
  lng: string
}

export interface Company {
  name: string
  catchPhrase: string
  bs: string
}

export interface Post {
  userId: number
  id: number
  title: string
  body: string
}

export interface ApiError {
  message: string
  status?: number
}

export type ViewMode = 'grid' | 'list'

export type SortField = 'name' | 'email' | 'company'

export interface FilterState {
  search: string
  sort: SortField
  favoritesOnly: boolean
}
