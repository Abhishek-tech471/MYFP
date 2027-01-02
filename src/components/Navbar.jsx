function Navbar() {
  const links = (
    <>
      <a href="#work">Work</a>
      <a href="#achievements">Achievements</a>
      <a href="#skills">Skills</a>
      <a href="#about">About</a>
      <a href="#education">Education</a>
    </>
  )

  return (
    <nav className="navbar" aria-label="Main">
      <div className="page-width nav-content">
        <a href="#home" className="nav-logo" aria-label="Abhishek Yadav, back to top">
          AY<span>.</span>
        </a>
        <div className="nav-links">{links}</div>
        <button className="nav-toggle" type="button" popoverTarget="mobile-links">
          Menu <span aria-hidden="true" />
        </button>
        <div
          id="mobile-links"
          className="nav-menu"
          popover="auto"
          onClick={(event) => {
            if (event.target.closest('a')) event.currentTarget.hidePopover()
          }}
        >
          {links}
        </div>
        <a href="#contact" className="nav-contact">
          Contact <span className="arrow" aria-hidden="true" />
        </a>
      </div>
    </nav>
  )
}

export default Navbar
