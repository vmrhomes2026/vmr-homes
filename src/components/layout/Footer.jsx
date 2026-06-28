export default function Footer() {
  return (
    <footer className="bg-secondary text-white py-10 mt-20">
      <div className="container mx-auto text-center">
        <h2 className="text-2xl font-bold">
          VMR Homes
        </h2>

        <p className="mt-2">
          Crafted with Vision – Built with Soul
        </p>

        <p className="mt-6 text-sm opacity-80">
          © {new Date().getFullYear()} VMR Homes. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}