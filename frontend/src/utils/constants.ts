import { Status } from '../types/types';

// Relative URL: the API is served from the same origin as the frontend
// (Ingress/nginx routes /todolist/api to the backend), so the same build
// works locally, on test subdomains and on ststas.dev without CORS.
export const BASE_URL: string = '/todolist/api';

export const StatusOptions: Status[] = [
  Status.PENDING,
  Status.IN_PROGRESS,
  Status.COMPLETED,
];

export const requiredFieldError = 'Please fill in this field.';
