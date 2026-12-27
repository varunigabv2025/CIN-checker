import { describe, expect, it } from 'vitest'
import { decodeCIN, validateCIN } from '../src/core'

describe('CIN evidence and decoding', () => {
  it('decodes the CAG Annexure XXII example', () => {
    expect(decodeCIN('U74140DL2015OPC284935', 2026)).toEqual({
      listing: 'Unlisted',
      industryCode: '74140',
      stateCode: 'DL',
      state: 'Delhi',
      year: 2015,
      companyTypeCode: 'OPC',
      companyType: 'One person company',
      registrationNumber: '284935',
    })
  })
  it('keeps numeric strings intact and listing independent of class', () => {
    expect(decodeCIN(' l00001mh1991plc000003 ', 2026)).toMatchObject({
      industryCode: '00001',
      listing: 'Listed',
      registrationNumber: '000003',
      companyType: 'Public limited company',
    })
    expect(decodeCIN('U40108UP2005PLC094368', 2026)?.listing).toBe('Unlisted')
  })
  it.each([
    ['U60231TZ1978PTC000801', 'Tamil Nadu'],
    ['U77309PN2024PLC227226', 'Maharashtra'],
    ['U40109UR2001SGC025867', 'Uttarakhand'],
    ['U27320CT2017PLC007918', 'Chhattisgarh'],
    ['U74999TG2017SGC117624', 'Telangana'],
    ['U21001TS2023PTC171372', 'Telangana'],
    ['U63090OR2000PLC006379', 'Odisha'],
    ['U65923DD1992SGC001221', 'Daman and Diu'],
    ['U65999DN1993GOI000051', 'Dadra and Nagar Haveli'],
  ])('recognizes recorded code in %s', (id, state) => {
    expect(validateCIN(id, 2026)).toMatchObject({
      formatValid: true,
      warnings: [],
      details: { state },
    })
  })
  it('separates unknown mappings from bad syntax', () => {
    const r = validateCIN('U12345ZZ2020XYZ000123', 2026)
    expect(r).toMatchObject({
      formatValid: true,
      details: {
        state: null,
        companyType: null,
        stateCode: 'ZZ',
        companyTypeCode: 'XYZ',
      },
    })
    expect(r.warnings.map((w) => w.code)).toEqual([
      'UNKNOWN_STATE',
      'UNKNOWN_TYPE',
    ])
  })
  it('shows uncertainty for disputed and secondary labels', () => {
    const r = validateCIN('U12345CG2020FLC000001', 2026)
    expect(r.warnings.map((w) => w.code)).toEqual([
      'SECONDARY_STATE',
      'AMBIGUOUS_TYPE',
    ])
    expect(r.details?.companyType).toBeNull()
  })
})

describe('CIN failures', () => {
  it.each([
    ['U74140DL2015OPC28493', 'CIN_LENGTH'],
    ['U74140DL2015OPC2849355', 'CIN_LENGTH'],
    ['X74140DL2015OPC284935', 'LISTING'],
    ['U74I40DL2015OPC284935', 'INDUSTRY_DIGITS'],
    ['U74140D12015OPC284935', 'STATE_LETTERS'],
    ['U74140DL2O15OPC284935', 'YEAR_DIGITS'],
    ['U74140DL20150PC284935', 'TYPE_LETTERS'],
    ['U74140DL2015OPC28493S', 'REGISTRATION_DIGITS'],
    ['U74140DL0000OPC284935', 'YEAR_RANGE'],
    ['U74140DL1849OPC284935', 'YEAR_RANGE'],
    ['U74140DL2027OPC284935', 'YEAR_RANGE'],
    ['U74140DL2015OPC28493５', 'NON_ASCII'],
  ])('explains %s', (id, code) => {
    const result = validateCIN(id, 2026)
    expect(result.errors).toEqual([{ code, message: expect.any(String) }])
    expect(result.formatValid).toBe(false)
    expect(decodeCIN(id, 2026)).toBeNull()
  })
  it.each([1850, 2026])('includes boundary %i', (year) => {
    expect(validateCIN(`U12345MH${year}PTC000001`, 2026).formatValid).toBe(true)
  })
  it('reports simultaneous mistakes', () => {
    expect(
      validateCIN('X74I40D12015OPC28493S', 2026).errors.map((e) => e.code),
    ).toEqual([
      'LISTING',
      'INDUSTRY_DIGITS',
      'STATE_LETTERS',
      'REGISTRATION_DIGITS',
    ])
  })
})

it('cannot silently skip future-year checks with a broken clock', () => {
  expect(() => validateCIN('U74140DL2015OPC284935', NaN)).toThrow(RangeError)
})
