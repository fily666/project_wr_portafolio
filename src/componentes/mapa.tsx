export const Credito = () => <a href="https://www.openstreetmap.org/copyright">© OpenMapTiles, © OpenStreetMap</a>

export const Band = ({ foto, alt }: { foto: string; alt: string }) =>
  <figure className="band"><img src={`/img/band-${foto}.webp`} alt={alt} width="424" height="1040" /></figure>

export const Celular = ({ foto, alt }: { foto: string; alt: string }) =>
  <figure className="celular"><img src={`/img/${foto}.webp`} alt={alt} width="640" height="1423" loading="lazy" /></figure>
