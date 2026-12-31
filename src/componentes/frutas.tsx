const FRUTAS = { limon: 'Limón, con sombrero vueltiao', mora: 'Mora, con gorro de fiesta y gafas de corazón', naranja: 'Naranja, con gorro de chef', fresa: 'Fresa, con corona' }

export const Frutas = ({ className }: { className: string }) =>
  <div className={className}>{Object.entries(FRUTAS).map(([fruta, alt]) => <img key={fruta} src={`/img/${fruta}.svg`} alt={alt} width="336" height="402" />)}</div>
