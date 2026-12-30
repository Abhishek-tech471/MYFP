import './Portrait.css'

function Portrait({ alt, fetchPriority }) {
  return (
    <div className="portrait">
      <picture>
        <source srcSet="/images/portrait.webp" type="image/webp" />
        <img
          src="/images/portrait.png"
          alt={alt}
          width="1084"
          height="1451"
          fetchPriority={fetchPriority}
        />
      </picture>
    </div>
  )
}

export default Portrait
