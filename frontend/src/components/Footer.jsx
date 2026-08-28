function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 text-center sm:px-6 lg:px-8">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} MediStock. All rights reserved.
        </p>

        <p className="mt-1 text-xs text-gray-400">
          Personal Medicine Inventory Manager
        </p>
      </div>
    </footer>
  );
}

export default Footer;