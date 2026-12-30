function Navbar() {
  return (
    <nav className="navbar" aria-label="Main">
      <div className="page-width nav-content">
        <a href="#home" className="nav-logo" aria-label="Abhishek Yadav, back to top">
          AY<span>.</span>
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
        </div>
        <a href="#contact" className="nav-contact">
          Contact <span className="arrow" aria-hidden="true" />
        </a>
      </div>
    </nav>
  )
}

export default Navbar
