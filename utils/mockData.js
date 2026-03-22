// Sample residents
export const mockResidents = [
  { id: '1', name: 'Rajesh Kumar', flat: '4B', tower: 'Tower 2', slot: 'B-42', phone: '9876543210', vehicles: [{ number: 'MH 04 AB 1234', type: 'Car' }] },
  { id: '2', name: 'Priya Mehta', flat: '7A', tower: 'Tower 1', slot: 'A-17', phone: '9823456789', vehicles: [{ number: 'DL 3C AX 9900', type: 'Car' }] },
  { id: '3', name: 'Suresh Babu', flat: '2C', tower: 'Tower 3', slot: 'C-05', phone: '9712345678', vehicles: [{ number: 'KA 05 MN 2210', type: 'Bike' }] },
  { id: '4', name: 'Anita Desai', flat: '5D', tower: 'Tower 1', slot: 'A-22', phone: '9654321098', vehicles: [{ number: 'MH 01 CD 4567', type: 'Car' }] },
  { id: '5', name: 'Mohan Joshi', flat: '1A', tower: 'Tower 2', slot: 'B-08', phone: '9543210987', vehicles: [{ number: 'MH 04 EF 7890', type: 'Car' }, { number: 'MH 04 GH 1122', type: 'Bike' }] },
];

// Sample passes
export const mockPasses = [
  { id: 'P001', visitorName: 'Amit Sharma', vehicleNumber: 'MH 04 CD 5678', vehicleType: 'Car', gate: 'Gate A', zone: 'P1', issuedBy: 'Rajesh Kumar', flat: '4B', issuedAt: new Date(Date.now() - 30 * 60000), expiresAt: new Date(Date.now() + 90 * 60000), status: 'active', scannedAt: new Date(Date.now() - 25 * 60000), note: 'Delivery from Amazon' },
  { id: 'P002', visitorName: 'Ritu Nair', vehicleNumber: 'MH 12 EF 3344', vehicleType: 'Car', gate: 'Gate B', zone: 'P2', issuedBy: 'Priya Mehta', flat: '7A', issuedAt: new Date(Date.now() - 150 * 60000), expiresAt: new Date(Date.now() - 30 * 60000), status: 'expired', scannedAt: new Date(Date.now() - 145 * 60000) },
  { id: 'P003', visitorName: 'Vikram Singh', vehicleNumber: 'MH 02 ZZ 5544', vehicleType: 'Bike', gate: 'Gate A', zone: 'P1', issuedBy: 'Suresh Babu', flat: '2C', issuedAt: new Date(Date.now() - 200 * 60000), expiresAt: new Date(Date.now() - 80 * 60000), status: 'expired', overstayMinutes: 80 },
  { id: 'P004', visitorName: 'Meena Iyer', vehicleNumber: 'KA 01 AB 9999', vehicleType: 'Car', gate: 'Gate A', zone: 'P1', issuedBy: 'Rajesh Kumar', flat: '4B', issuedAt: new Date(Date.now() - 10 * 60000), expiresAt: new Date(Date.now() + 230 * 60000), status: 'active', scannedAt: null },
];

// Sample gate log entries
export const mockGateLog = [
  { id: 'L001', vehicleNumber: 'MH 04 AB 1234', visitorName: 'Amit Sharma', flat: '4B', gate: 'Gate A', entryTime: '2:34 PM', status: 'in' },
  { id: 'L002', vehicleNumber: 'DL 3C AX 9900', visitorName: 'Ritu Nair', flat: '7A', gate: 'Gate A', entryTime: '1:12 PM', status: 'out' },
  { id: 'L003', vehicleNumber: 'KA 05 MN 2210', visitorName: 'Vikram Singh', flat: '2C', gate: 'Gate A', entryTime: '11:08 AM', status: 'denied' },
  { id: 'L004', vehicleNumber: 'MH 01 CD 4567', visitorName: 'Arun Patel', flat: '5D', gate: 'Gate B', entryTime: '10:22 AM', status: 'in' },
  { id: 'L005', vehicleNumber: 'MH 04 EF 7890', visitorName: 'Sunita Rao', flat: '1A', gate: 'Gate A', entryTime: '9:45 AM', status: 'out' },
];

// Analytics mock data
export const mockWeeklyEntries = [
  { day: 'M', count: 22 },
  { day: 'T', count: 35 },
  { day: 'W', count: 28 },
  { day: 'T', count: 42 },
  { day: 'F', count: 38 },
  { day: 'S', count: 15 },
  { day: 'S', count: 10 },
];

export const mockHourlyEntries = [
  { hour: '6AM', count: 2 },
  { hour: '8AM', count: 8 },
  { hour: '10AM', count: 15 },
  { hour: '12PM', count: 12 },
  { hour: '2PM', count: 18 },
  { hour: '4PM', count: 22 },
  { hour: '6PM', count: 35 },
  { hour: '8PM', count: 28 },
  { hour: '10PM', count: 5 },
];

export const mockTopFlats = [
  { flat: '4B', tower: 'Tower 2', entries: 42 },
  { flat: '7A', tower: 'Tower 1', entries: 36 },
  { flat: '2C', tower: 'Tower 3', entries: 28 },
  { flat: '5D', tower: 'Tower 1', entries: 22 },
  { flat: '1A', tower: 'Tower 2', entries: 18 },
];
