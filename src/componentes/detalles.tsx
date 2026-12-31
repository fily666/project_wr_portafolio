export const Detalles = ({ de, tarjetas }: { de: string[][]; tarjetas?: boolean }) =>
  <dl className={tarjetas ? 'tarjetas' : 'detalles'}>{de.map(([que, como]) => <div key={que}><dt>{que}</dt><dd>{como}</dd></div>)}</dl>
