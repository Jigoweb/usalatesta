export interface CeisCenter {
  type: 'ceis';
  id: string;
  region: string;
  city: string;
  province: string;
  name: string;
  sede?: string;
  address: string;
  cap: string;
  phone: string;
  emails: string[];
  website: string;
}

export const ceisCenters: CeisCenter[] = [
  {
    type: 'ceis',
    id: 'ceis-lazio-roma-1',
    region: 'LAZIO',
    city: 'ROMA',
    province: 'ROMA',
    name: 'CeIS - Centro Italiano di Solidarietà don Mario Picchi',
    sede: 'Sede Centrale Paolo VI',
    address: 'Via Attilio Ambrosini, 129',
    cap: '00147',
    phone: '06 54195213',
    emails: ['ceis@ceis.it', 'accoglienza@ceis.it'],
    website: 'https://ceisroma.it',
  },
];
