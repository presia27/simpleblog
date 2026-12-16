export function Footer() {
  return (
    <footer className="contentMargins min-h-16 mt-16 border-t border-accent-darker">
      <section>
        <small>&copy; {new Date().getFullYear()}</small>
      </section>
    </footer>
  );
}
