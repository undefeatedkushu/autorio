import { auth } from "@/auth";
import LogoutButton from "@/components/auth/LogoutButton";

export default async function AccountPage() {
  const session = await auth();

  if (!session?.user) {
    return (
      <main>
        <h1>Account</h1>
        <p>You are not logged in.</p>
      </main>
    );
  }

  return (
    <main>
        <h1>Account</h1>

        <p>
        Welcome, {session.user.name ?? "Customer"}!
        </p>

        <p>Email: {session.user.email}</p>

        <p>Role: {session.user.role}</p>

        <p>User ID: {session.user.id}</p>

        <LogoutButton />
    </main>
    );
}