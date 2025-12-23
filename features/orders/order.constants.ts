import type { Order } from './order.interface';

export const MOCK_ORDERS: Order[] = [
  {
    id: '1',
    orderNumber: 92,
    status: 'draft',
    products: [
      { name: 'Fujifilm XT20', quantity: 2 },
      { name: 'Tripod Xtramax', quantity: 3 },
      { name: '50mm Leica Lens', quantity: 1 },
    ],
    timeline: {
      startDate: '2024-11-03T14:00:00',
      endDate: '2024-11-09T14:00:00',
    },
    customer: {
      id: 'c1',
      name: 'Darrell Steward',
      source: 'website',
    },
  },
  {
    id: '2',
    orderNumber: 100,
    status: 'overTime',
    products: [{ name: 'Canon 600D', quantity: 1 }],
    timeline: {
      startDate: '2024-10-27T09:00:00',
      endDate: '2024-10-31T09:00:00',
    },
    customer: {
      id: 'c2',
      name: 'Darlene Fox',
      source: 'website',
    },
  },
  {
    id: '3',
    orderNumber: 95,
    status: 'active',
    products: [
      { name: 'DJI Mavic 3', quantity: 1 },
      { name: 'Go Pro Hero 5', quantity: 1 },
      { name: 'Battery pack', quantity: 1 },
    ],
    timeline: {
      startDate: '2024-10-26T09:00:00',
      endDate: '2024-11-02T12:00:00',
    },
    customer: {
      id: 'c3',
      name: 'Floyd Miles',
      source: 'website',
    },
  },
  {
    id: '4',
    orderNumber: 99,
    status: 'active',
    products: [
      { name: 'Go Pro Hero 4', quantity: 1 },
      { name: '50mm Leica Lens', quantity: 1 },
    ],
    timeline: {
      startDate: '2024-10-28T11:30:00',
      endDate: '2024-11-04T11:30:00',
    },
    customer: {
      id: 'c4',
      name: 'Ralph Edwards',
      source: 'website',
    },
  },
  {
    id: '5',
    orderNumber: 94,
    status: 'active',
    products: [{ name: 'Fujifilm 35mm Lens', quantity: 2 }],
    timeline: {
      startDate: '2024-10-30T09:00:00',
      endDate: '2024-11-04T09:00:00',
    },
    customer: {
      id: 'c5',
      name: 'Munawir Efendi',
      source: 'inStore',
    },
  },
  {
    id: '6',
    orderNumber: 98,
    status: 'active',
    products: [{ name: 'Go Pro Hero 5', quantity: 1 }],
    timeline: {
      startDate: '2024-10-29T07:00:00',
      endDate: '2024-11-05T07:00:00',
    },
    customer: {
      id: 'c6',
      name: 'Courtney Henry',
      source: 'website',
    },
  },
  {
    id: '7',
    orderNumber: 97,
    status: 'active',
    products: [
      { name: 'Go Pro Hero 5', quantity: 1 },
      { name: '0mm Fuji Lens', quantity: 1 },
    ],
    timeline: {
      startDate: '2024-11-01T09:00:00',
      endDate: '2024-11-07T09:00:00',
    },
    customer: {
      id: 'c7',
      name: 'Mario San',
      source: 'website',
    },
  },
  {
    id: '8',
    orderNumber: 101,
    status: 'upcoming',
    products: [
      { name: 'Go Pro Hero 4', quantity: 1 },
      { name: '50mm Leica Lens', quantity: 1 },
    ],
    timeline: {
      startDate: '2024-11-02T12:00:00',
      endDate: '2024-11-06T09:00:00',
    },
    customer: {
      id: 'c8',
      name: 'Floyd Miles',
      source: 'inStore',
    },
  },
  {
    id: '9',
    orderNumber: 93,
    status: 'upcoming',
    products: [
      { name: 'Go Pro Hero 4', quantity: 1 },
      { name: '50mm Leica Lens', quantity: 1 },
    ],
    timeline: {
      startDate: '2024-11-03T07:00:00',
      endDate: '2024-11-07T19:00:00',
    },
    customer: {
      id: 'c9',
      name: 'Ralph Edwards',
      source: 'website',
    },
  },
  {
    id: '10',
    orderNumber: 96,
    status: 'completed',
    products: [
      { name: 'Fujifilm XT3', quantity: 1 },
      { name: '50mm Fuji Lens', quantity: 1 },
    ],
    timeline: {
      startDate: '2024-10-24T16:00:00',
      endDate: '2024-10-31T16:00:00',
    },
    customer: {
      id: 'c10',
      name: 'Esther Howard',
      source: 'website',
    },
  },
];

