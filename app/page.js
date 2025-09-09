import { ngambilDataUsers } from "./lib/actions";

export default async function Home() {
  const users = await ngambilDataUsers();
  console.log(users);

  return (
    <table>
      <tr>
        <th>ID</th>
        <th>NAME</th>
        <th>EMAIL</th>
      </tr>
      {users.map((user) => (
        <tr key={user.id}>
          <td>{user.id}</td>
          <td>{user.name}</td>
        </tr>
      ))}
    </table>
  );
}
