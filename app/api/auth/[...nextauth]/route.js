import { connectDB } from "@/lib/db";
import User from "@/models/User";
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GithubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";


export const authOptions = {
  providers: [
  
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),


    GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),

  
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        await connectDB();

        // Find user
        const user = await User.findOne({ email: credentials.email });
        if (!user) {
          throw new Error("Invalid Credentials")
        };

        const isValid = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isValid) {
          throw new Error("Invalid Credentials")
        }
        return user;
      },
    }),
  ],

  pages: {
    signIn: "/login",
  },

  callbacks: {
    async signIn({ user, account }) {
      await connectDB();

      // If OAuth login → save user
      if (account.provider !== "credentials") {
        const existingUser = await User.findOne({ email: user.email });

        if (!existingUser) {
          await User.create({
            name: user.name,
            email: user.email,
            image: user.image,
            provider: account.provider,
            password: null,
          });
        }
      }
      return true;

    },

    async session({ session }) {

      await connectDB();

      const dbUser = await User.findOne({ email: session.user.email });

      session.user.id = dbUser._id.toString();
      session.user.passwordSet = dbUser.password ? true : false;

      return session;

    },

    async redirect({ baseUrl }) {
      return baseUrl + "/";
    }
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
