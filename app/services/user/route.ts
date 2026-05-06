import { userSchema } from "@/lib/schema";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const result = userSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json({ errors: result.error.flatten() });
  }

  return NextResponse.json({
    message: "OK",
    data: result.data,
  });
}

export async function createUser(formData: FormData): Promise<void> {
  const data = {
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const result = userSchema.safeParse(data);

  if (!result.success) {
    console.log("errors");
    return;
  }

  console.log("SUCCESS", result.data);
}
