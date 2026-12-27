export type Entity = 'Company' | 'LLP' | 'Unknown'
export type ErrorCode =
  | 'EMPTY'
  | 'NON_ASCII'
  | 'UNKNOWN_IDENTIFIER'
  | 'CIN_LENGTH'
  | 'LISTING'
  | 'INDUSTRY_DIGITS'
  | 'STATE_LETTERS'
  | 'YEAR_DIGITS'
  | 'YEAR_RANGE'
  | 'TYPE_LETTERS'
  | 'REGISTRATION_DIGITS'
  | 'LLPIN_LENGTH'
  | 'LLPIN_PREFIX'
  | 'LLPIN_SEPARATOR'
  | 'LLPIN_SUFFIX'
export type WarningCode =
  'UNKNOWN_STATE' | 'SECONDARY_STATE' | 'UNKNOWN_TYPE' | 'AMBIGUOUS_TYPE'
export interface Issue<T extends string> {
  code: T
  message: string
}
export interface CompanyDetails {
  listing: 'Listed' | 'Unlisted'
  industryCode: string
  stateCode: string
  state: string | null
  year: number
  companyTypeCode: string
  companyType: string | null
  registrationNumber: string
}
interface Base {
  original: string
  normalized: string
  errors: Issue<ErrorCode>[]
  warnings: Issue<WarningCode>[]
  registrationVerified: false
}
export type Result = Base &
  (
    | { formatValid: true; entity: 'Company'; details: CompanyDetails }
    | { formatValid: true; entity: 'LLP'; details: null }
    | { formatValid: false; entity: Entity; details: null }
  )
export type Row = Result & { lineNumber: number; duplicateOf: number | null }
