export default function NotFound() {
  return (
    <div className="container py-12">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Portfolio Tidak Ditemukan</h1>
        <p className="text-muted-foreground mb-8">
          Maaf, portfolio yang Anda cari tidak ditemukan.
        </p>
        <a href="/portfolio" className="text-primary hover:underline">
          Kembali ke halaman portfolio
        </a>
      </div>
    </div>
  );
}