// An invite link holds the room code after ? and the key to the chat after #. Neither may reach the visitor statistics
export const pageUrl = (url: string) => url.split(/[?#]/)[0];
