const TOKEN_KEY = "PM_TOKEN";

export const token = {
    get: () => localStorage.getItem(TOKEN_KEY),
    set: (token) => localStorage.setItem(TOKEN_KEY, token),
    remove: () => localStorage.removeItem(TOKEN_KEY),
    clear: () => localStorage.clear(),
}