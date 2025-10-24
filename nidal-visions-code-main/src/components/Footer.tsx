const Footer = () => {
  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="container mx-auto text-center">
        <p className="text-muted-foreground">
          © {new Date().getFullYear()} Rehahla Nidal. Built with passion and creativity.
        </p>
        <p className="text-sm text-muted-foreground/70 mt-2">
          All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
