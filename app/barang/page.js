import { ngambilDataBarang } from "../lib/actions";

export default async function BarangPage() {
  const barang = await ngambilDataBarang();

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Data Barang</h1>
      <table className="w-full border border-gray-300">
        <thead className="bg-black-200">
          <tr>
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Nama Barang</th>
            <th className="border px-4 py-2">Harga</th>
            <th className="border px-4 py-2">Stok</th>
          </tr>
        </thead>
        <tbody>
          {barang.map((item) => (
            <tr key={item.id} className="hover:bg-gray-100">
              <td className="border px-4 py-2">{item.id}</td>
              <td className="border px-4 py-2">{item.nama_barang}</td>
              <td className="border px-4 py-2">Rp {item.harga}</td>
              <td className="border px-4 py-2">{item.stok}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
