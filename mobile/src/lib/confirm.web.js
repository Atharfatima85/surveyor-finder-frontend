// For the browser preview only: Alert does nothing on the web.
export const confirm = async ({ title, message }) => window.confirm(`${title}\n\n${message}`);
