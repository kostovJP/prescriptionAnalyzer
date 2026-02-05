export default function Footer() {
  return (
    <footer className="text-center text-gray-600" role="contentinfo">
      <p>
        © {new Date().getFullYear()} Blood Report Parser. Making healthcare more
        accessible with AI technology.
      </p>
    </footer>
  );
}
