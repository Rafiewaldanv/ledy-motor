import { linkWa, tabBaru } from './wa.js'

export function TautanWa({ pesan = 'Halo Ledy Motor, saya butuh bantuan. Masalahnya: ', ...props }) {
  const url = linkWa(pesan)
  return <a href={url} target={tabBaru(url)} rel="noopener noreferrer" {...props} />
}
