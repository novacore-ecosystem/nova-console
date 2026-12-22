/** What the server knows about the session cookie before the page renders; a render hint, never an authorization decision */
export interface InitialAuthState {
  hasAccessToken: boolean;
  hasRefreshToken: boolean;
  needsRefresh: boolean;
}
