export default function Footer({ t }) {
  return (
    <footer className="wrap">
      <span>{t.footer[0]}</span>
      <span>{t.footer[1]}</span>
    </footer>
  );
}
