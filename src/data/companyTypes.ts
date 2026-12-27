// FLC is known but has conflicting descriptions in the manuals.
export const companyTypes: Readonly<Record<string, string | null>> = {
  PLC: 'Public limited company',
  PTC: 'Private limited company',
  OPC: 'One person company',
  GOI: 'Union government company',
  SGC: 'State government company',
  NPL: 'Not-for-profit company',
  FTC: 'Foreign-linked private limited company',
  FLC: null,
  ULL: 'Public company with unlimited liability',
  ULT: 'Private company with unlimited liability',
  GAP: 'Public association',
  GAT: 'Private association',
}
