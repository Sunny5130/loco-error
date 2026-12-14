import ServerDown from './components/ServerDown.jsx'

// The status code can be driven from the URL, e.g. /?code=402
// Anything other than 402 falls back to 500.
function readStatusCode() {
  const raw = new URLSearchParams(window.location.search).get('code')
  return raw === '402' ? 402 : 500
}

export default function App() {
  return <ServerDown statusCode={readStatusCode()} />
}
