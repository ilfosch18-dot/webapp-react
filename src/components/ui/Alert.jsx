export default function Alert({type = '',children}) {
  return (
    <p className={`alert alert-${type}`}>{children}</p>
  )
}