import PaginaDev from './dev/PaginaDev'

export default function App() {
  if (window.location.pathname === '/dev') return <PaginaDev />
  return <h1>Seterra</h1>
}
