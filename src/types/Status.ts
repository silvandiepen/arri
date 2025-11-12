export const Status  = {
  DEFAULT: 'default',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
  SUCCESS: 'success'
}

export type Status = typeof Status[keyof typeof Status];
