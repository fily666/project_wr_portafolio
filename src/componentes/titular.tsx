import { Cabeza } from './cabeza'

export const Titular = ({ titulo, children }: { titulo: string; children: React.ReactNode }) => (
  <div className="presenta">
    <Cabeza />
    <h1>{titulo}</h1>
    <p className="lema">{children}</p>
  </div>
)
