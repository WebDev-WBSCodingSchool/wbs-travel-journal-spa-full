import { createAuthClient } from 'better-auth/react';
import { adminClient } from 'better-auth/client/plugins';

// No baseURL: the API is on the same origin, so the client calls /api/auth
export const authClient = createAuthClient({
  plugins: [adminClient()]
});
