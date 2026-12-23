// Shared full-screen layout metrics.
// Every game screen fills the whole viewport the same way: edge to edge,
// no outer padding, no max-width, no rounded corners.
export const FULLSCREEN_SCREEN = {
  width: '100%',
  minHeight: '100vh',
  margin: 0,
  padding: 0,
  boxSizing: 'border-box'
};

export const FULLSCREEN_PANEL = {
  width: '100%',
  maxWidth: 'none',
  minHeight: '100vh',
  margin: 0,
  padding: '30px',
  border: '2px solid #39FF14',
  borderRadius: 0,
  boxSizing: 'border-box'
};
