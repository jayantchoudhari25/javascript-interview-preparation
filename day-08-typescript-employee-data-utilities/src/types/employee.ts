export interface Employee {
  readonly id: number;
  name: string;
  email: string;
  departmentId: number;
  salary: number;
  designation?: string;
  isActive: boolean;
}
