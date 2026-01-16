import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import PasswordRedirect from "../components/PasswordRedirect";
import Navbar from "../components/Navbar";
// import EditProfileForm from "./EditProfileForm";

export default async function Profile() {
  const session = await getServerSession(authOptions);

  if (!session) return <p>Please login to view profile.</p>;

  await connectDB();
  const user = await User.findOne({ email: session.user.email });

  return (
    <PasswordRedirect>
      <Navbar />

    <div className="max-w-lg mx-auto mt-10 bg-gray-800 shadow-md rounded-xl p-6 text-center">
      <img
        src={user.image}
        className="w-28 h-28 mx-auto rounded-full border shadow"
        alt="Profile"
        />

      <h1 className="text-2xl text-blue-300 font-bold mt-4">{user.name}</h1>
      <p className="text-gray-600">{user.email}</p>

      {user.bio && (
        <p className="text-gray-500 mt-2 italic">"{user.bio}"</p>
      )}

      <p className="mt-4 text-sm text-gray-500">
        Joined on: {new Date(user.createdAt).toLocaleDateString()}
      </p>

      {/* <div className="mt-6">
        <EditProfileForm user={user} />
        </div> */}
    </div>

        </PasswordRedirect>
  );
}