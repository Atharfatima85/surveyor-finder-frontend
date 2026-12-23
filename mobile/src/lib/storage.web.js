// For the browser preview only: there is no SecureStore on the web. Closing the tab signs out.
const KEY = 'refresh_token';

export const readToken = async () => sessionStorage.getItem(KEY);
export const saveToken = async (token) => sessionStorage.setItem(KEY, token);
export const clearToken = async () => sessionStorage.removeItem(KEY);
