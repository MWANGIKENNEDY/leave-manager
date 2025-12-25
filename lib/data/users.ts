export type User = {
  id: string;
  name: string;
  email: string;
  role: 'employee' | 'manager' | 'admin';
  department?: string;
};

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@safaricom.co.ke',
    role: 'employee',
    department: 'Engineering',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@safaricom.co.ke',
    role: 'manager',
    department: 'Engineering',
  },
  {
    id: '3',
    name: 'Admin User',
    email: 'admin@safaricom.co.ke',
    role: 'admin',
    department: 'HR',
  },
  {
    id: '4',
    name: 'Alice Johnson',
    email: 'alice.johnson@safaricom.co.ke',
    role: 'employee',
    department: 'Marketing',
  },
  {
    id: '5',
    name: 'Bob Williams',
    email: 'bob.williams@safaricom.co.ke',
    role: 'employee',
    department: 'Sales',
  },
];

