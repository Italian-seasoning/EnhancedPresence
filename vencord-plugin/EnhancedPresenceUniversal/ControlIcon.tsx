/* Licensed under GPL-3.0-or-later. */
import { React } from "@webpack/common";

const paths = {
    music: "M9 18V5l11-2v13M9 8l11-2M9 18c0 2-6 3-6 0s6-3 6 0Zm11-2c0 2-6 3-6 0s6-3 6 0Z",
    shelf: "M5 3h14v18l-7-4-7 4V3Z",
    workspaces: "M3 7h7l2 2h9v11H3V7Zm0 0V4h7l2 3",
    notifications: "M18 8a6 6 0 0 0-12 0c0 8-3 8-3 10h18c0-2-3-2-3-10ZM10 21h4",
    voice: "M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0V5Zm-4 6v1a7 7 0 0 0 14 0v-1M12 19v3m-4 0h8",
    appearance: "M4 7h16M4 17h16M9 4v6m6 4v6",
    close: "m6 6 12 12M6 18 18 6",
    previous: "M5 5v14m14-14-10 7 10 7V5Z",
    next: "M19 5v14M5 5l10 7-10 7V5Z",
    play: "m8 4 12 8-12 8V4Z",
    pause: "M8 5v14M16 5v14"
};
export function ControlIcon({ name }: { name: keyof typeof paths }) {
    return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
