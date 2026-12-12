export function Header({ name }) {
  return (
    <header>
      <span id="nm">{name}</span>
      <nav>
        <a href="#gallery">Gallery</a>
        <a href="#talk">Let’s talk</a>
      </nav>
    </header>
  );
}
