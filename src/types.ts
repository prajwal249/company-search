export type Company = { number: string; name: string; oldName: string; state: string; incorporated: string; status: string; capital: number }
export type Result = { company: Company; reason: string; field?: 'number' | 'name' | 'oldName'; score: number }
