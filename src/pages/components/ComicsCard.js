export default function ComicsCard ({title, thumb}) {

  return <div>
    <img src={thumb} alt={title} />
    <p>{title}</p>
  </div>
}