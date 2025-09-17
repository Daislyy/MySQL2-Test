import {
  ngambilDataUsers,
  storeUser,
  updateUser,
  deleteUser,
} from "../lib/actions";

export default async function Home() {
  const users = await ngambilDataUsers();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-black mb-8 text-center">
          Manajemen Pengguna
        </h1>

        {/* Tabel Pengguna */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-10">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-black uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-black uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-black uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-black uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-black">
                      {user.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-black">
                      {user.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-black">
                      {user.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-3">
                        {/* Form edit */}
                        <form
                          action={updateUser}
                          className="flex items-center space-x-2"
                        >
                          <input type="hidden" name="id" value={user.id} />
                          <input
                            type="text"
                            name="name"
                            defaultValue={user.name}
                            className="w-32 border border-gray-300 rounded-md px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-black"
                            placeholder="Nama"
                          />
                          <input
                            type="email"
                            name="email"
                            defaultValue={user.email}
                            className="w-48 border border-gray-300 rounded-md px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-black"
                            placeholder="Email"
                          />
                          <button
                            type="submit"
                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-sm transition-colors"
                          >
                            Update
                          </button>
                        </form>

                        {/* Button delete */}
                        <form
                          action={deleteUser.bind(null, user.id)}
                          className="inline-block"
                        >
                          <button
                            type="submit"
                            className="bg-gray-200 hover:bg-gray-300 text-black px-3 py-1 rounded-md text-sm transition-colors"
                          >
                            Delete
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Form tambah user */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-6 text-black text-center">
            Tambah User Baru
          </h2>

          <form action={storeUser}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-black mb-2">
                  Nama User
                </label>
                <input
                  type="text"
                  name="name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition text-black"
                  placeholder="Masukkan nama user"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition text-black"
                  placeholder="Masukkan alamat email"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 rounded-lg transition-colors"
            >
              Tambah User
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
