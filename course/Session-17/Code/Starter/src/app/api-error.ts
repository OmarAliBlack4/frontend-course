import { HttpErrorResponse } from '@angular/common/http';

// turns a failed request into a message the user understands
export function errorMessage(error: HttpErrorResponse): string {
  if (error.status === 0) {
    return 'Cannot reach the server';
  }

  return error.error?.title ?? 'Something went wrong';
}
