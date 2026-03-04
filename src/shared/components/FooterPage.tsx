const FooterPage = () => {
  return (
    <footer className="flex flex-col items-center justify-center p-5 gap-10 bg-secondary">
      <div className="flex justify-between lg:px-40 md:px-20 w-full">
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Company</h3>
          <ul className="space-y-2">
            <li>About</li>
            <li>Careers</li>
            <li>Blog</li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Product</h3>
          <ul className="space-y-2">
            <li>Features</li>
            <li>Pricing</li>
            <li>Security</li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Resources</h3>
          <ul className="space-y-2">
            <li>Documentation</li>
            <li>Help Center</li>
            <li>Community</li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Legal</h3>
          <ul className="space-y-2">
            <li>Privacy</li>
            <li>Terms</li>
            <li>Cookie Policy</li>
          </ul>
        </div>
      </div>

      <div className="p-4">
        <p className="font-light">
          &copy; 2026 Landing Pages. All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default FooterPage;
