import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import User from "@/models/User";
import { connectDB } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req) {
  await connectDB();

  const session = await getServerSession(authOptions);
  if (!session)
    return Response.json({ error: "Not logged in" }, { status: 401 });

  const { password } = await req.json();
  const hashedPassword = await bcrypt.hash(password, 10);

  await User.findOneAndUpdate(
    { email: session.user.email },
    { password: hashedPassword }
  );

  return Response.json({ success: true });
}
