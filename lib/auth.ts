// lib/auth.ts
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions"; // adjust path as needed

export async function auth() {
    return await getServerSession(authOptions);
}