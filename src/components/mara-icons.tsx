/* Pictogrammes des réseaux sociaux et de WhatsApp, repris de la maquette. */
export function MaraIconSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol fill="currentColor" id="i-fb" viewBox="0 0 24 24">
        <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.3c0-.8.3-1.3 1.4-1.3h1.5V5.3c-.3 0-1.1-.1-2.1-.1-2.2 0-3.7 1.3-3.7 3.8V11H8.2v3h2.4v7h2.9z" />
      </symbol>
      <symbol fill="currentColor" id="i-ig" viewBox="0 0 24 24">
        <rect
          x="3.5"
          y="3.5"
          width="17"
          height="17"
          rx="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.2" cy="6.8" r="1.2" />
      </symbol>
      <symbol fill="currentColor" id="i-tt" viewBox="0 0 24 24">
        <path d="M16.6 3c.3 2.3 1.6 3.7 3.9 3.9v3c-1.4.1-2.7-.3-3.9-1.1v5.6c0 3.6-2.5 5.6-5.4 5.6a5.4 5.4 0 0 1-5.4-5.4c0-3.3 2.9-5.7 6.3-5.2v3.1c-1.7-.5-3.2.5-3.2 2.1 0 1.3 1 2.3 2.3 2.3 1.4 0 2.4-1 2.4-2.6V3h3z" />
      </symbol>
      <symbol fill="currentColor" id="i-yt" viewBox="0 0 24 24">
        <path
          fillRule="evenodd"
          d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8c.2.9.9 1.6 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z"
        />
      </symbol>
      <symbol fill="currentColor" id="i-sc" viewBox="0 0 24 24">
        <path
          d="M12 3.2c-2.9 0-4.8 2.1-4.8 5v1.6c-.5.1-1 .1-1.5-.1-.4-.1-.8.2-.8.6 0 .5.7.8 1.5 1-.3 1-1.1 1.8-2.3 2.1.7.7 1.6.9 2.5.7.2.4.4.8.6 1.1.6.1 1.3 0 1.8.4.7.5 1.4 1.4 3 1.4s2.3-.9 3-1.4c.5-.4 1.2-.3 1.8-.4.2-.3.4-.7.6-1.1.9.2 1.8 0 2.5-.7-1.2-.3-2-1.1-2.3-2.1.8-.2 1.5-.5 1.5-1 0-.4-.4-.7-.8-.6-.5.2-1 .2-1.5.1V8.2c0-2.9-1.9-5-4.8-5z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol fill="currentColor" id="i-wa" viewBox="0 0 24 24">
        <path d="M12 2.5a9.4 9.4 0 0 0-8 14.3L2.6 21.5l4.8-1.3A9.4 9.4 0 1 0 12 2.5zm0 1.9a7.5 7.5 0 1 1-3.9 13.9l-.3-.2-2.8.8.8-2.7-.2-.3A7.5 7.5 0 0 1 12 4.4z" />
        <path d="M9 7.9c-.4 0-.9.5-.9 1.2 0 2.7 3.2 5.8 5.8 5.8.7 0 1.2-.5 1.2-.9 0-.2-.1-.4-.3-.5l-1.4-.7c-.2-.1-.4 0-.6.2l-.5.5c-1.1-.4-2-1.3-2.4-2.4l.5-.5c.2-.2.3-.4.2-.6l-.7-1.4c-.1-.2-.3-.3-.5-.3H9z" />
      </symbol>
    </svg>
  );
}

export function MaraIcon({ name }: { name: "fb" | "ig" | "tt" | "yt" | "sc" | "wa" }) {
  return (
    <svg className="ic" aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}
