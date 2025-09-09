import { ngambilDataUsers, storeUser } from "../lib/actions";

export default async function Home() {
  const users = await ngambilDataUsers();

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">USER</th>
            <th className="border px-4 py-2">EMAIL</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="border px-4 py-2">{user.id}</td>
              <td className="border px-4 py-2">{user.name}</td>
              <td className="border px-4 py-2">{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>

       
      <form action={storeUser} className="max-w-md mx-auto my-10 p-6  rounded-2xl shadow mr-30">
        <h2 className="text-xl font-bold mb-4 text-center">Tambah User</h2>


        <div className="mb-3">
          <label className="block text-sm font-medium mb-1">User</label>
          <input
            type="text"
            name="name"
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-600 outline-none"
          />
        </div>

        <div className="mb-3">
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-600 outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded-lg hover:bg-red-600 transition"
        >
          Simpan
        </button>
      </form>
    </div>
  );
}
