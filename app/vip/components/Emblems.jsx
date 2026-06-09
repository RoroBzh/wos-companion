// Sprite SVG des emblèmes de bannière gratuite — référencé via <use href="#em-...">
export default function Emblems() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <symbol id="em-flocon" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <path d="M12 2v20M2.7 6.8l18.6 10.4M21.3 6.8L2.7 17.2" />
            <path d="M12 5.4l2.4-2.4M12 5.4 9.6 3M12 18.6 9.6 21M12 18.6l2.4 2.4M5.4 8.6 2.4 8 2 11M18.6 15.4l3 .6.4-3M18.6 8.6l3-.6.4 3M5.4 15.4l-3 .6L2 13" />
          </g>
        </symbol>
        <symbol id="em-bouclier" viewBox="0 0 24 24">
          <path fill="currentColor" d="M12 2l8 3v6c0 5-3.4 8.4-8 11-4.6-2.6-8-6-8-11V5l8-3z" />
        </symbol>
        <symbol id="em-arc" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M4 20C14 20 20 14 20 4" />
            <path d="M4 4l16 16M4 4h5M4 4v5M20 20h-5M20 20v-5" />
          </g>
        </symbol>
        <symbol id="em-aigle" viewBox="0 0 24 24">
          <path fill="currentColor" d="M12 3c2 2 4 2 7 2-1.5 2-3 2.6-4.5 2.8L21 11c-2.5.4-4.2-.2-6-1.3.6 2 .4 4-1 6.3-.6-1.2-1.2-2-2-2.6-.8.6-1.4 1.4-2 2.6-1.4-2.3-1.6-4.3-1-6.3C5.2 10.8 3.5 11.4 1 11l6.5-3.2C6 7.6 4.5 7 3 5c3 0 5 0 7-2 .6.6 1.3 1 2 1z" />
        </symbol>
        <symbol id="em-manette" viewBox="0 0 24 24">
          <path fill="currentColor" d="M7 7h10a5 5 0 0 1 5 5v.5a3.5 3.5 0 0 1-6.4 1.9l-.3-.4H8.7l-.3.4A3.5 3.5 0 0 1 2 12.5V12a5 5 0 0 1 5-5z" />
          <g fill="#15203a">
            <rect x="5" y="10.2" width="4" height="1.4" rx=".7" />
            <rect x="6.3" y="8.9" width="1.4" height="4" rx=".7" />
            <circle cx="16" cy="10.5" r=".9" />
            <circle cx="18" cy="12.3" r=".9" />
          </g>
        </symbol>
        <symbol id="em-couronne" viewBox="0 0 24 24">
          <path fill="currentColor" d="M3 8l4 3 5-6 5 6 4-3-2 11H5L3 8z" />
        </symbol>
        <symbol id="em-flamme" viewBox="0 0 24 24">
          <path fill="currentColor" d="M12 2c1 3-1 4.5-2.5 6.5C8 10.4 7 12 7 14a5 5 0 0 0 10 0c0-2.2-1-4-2.5-6 .8 1.6.3 3-.8 3.6.4-2.6-1-5.4-1.7-9.6z" />
        </symbol>
        <symbol id="em-patte" viewBox="0 0 24 24">
          <g fill="currentColor">
            <ellipse cx="12" cy="16" rx="5" ry="4" />
            <circle cx="6" cy="10" r="2.1" />
            <circle cx="10" cy="6.5" r="2.1" />
            <circle cx="14" cy="6.5" r="2.1" />
            <circle cx="18" cy="10" r="2.1" />
          </g>
        </symbol>
        <symbol id="em-epee" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 3l-9 9M14 5l5-2-2 5" />
            <path d="M4 20l4.5-4.5M7 17l-3 3M10.5 13.5 12 15" />
            <path d="M3.5 16.5 7.5 20.5" />
          </g>
        </symbol>
        <symbol id="em-etoile" viewBox="0 0 24 24">
          <path fill="currentColor" d="M12 2.5l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 17.3 6.2 20.6l1.5-6.5-5-4.4 6.6-.6z" />
        </symbol>
      </defs>
    </svg>
  )
}
