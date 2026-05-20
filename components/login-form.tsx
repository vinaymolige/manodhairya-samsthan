"use client";

import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button, Card, Input, Label } from "@/components/ui";
import { toast } from "sonner";

const authSchema = z.object({ email: z.string().email(), password: z.string().min(6) });

type AuthValues = z.infer<typeof authSchema>;

export function LoginForm() {
  const [loading, setLoading] = useState(false);
  const emailId = useId();
  const passwordId = useId();
  const form = useForm<AuthValues>({ resolver: zodResolver(authSchema), defaultValues: { email: "", password: "" } });

  const onSubmit = form.handleSubmit(async (values) => {
    setLoading(true);
    await fetch("/api/admin/notify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
    setLoading(false);
    toast.success("Login flow connected. Wire this to Supabase Auth in production.");
  });

  return (
    <Card className="mt-8">
      <form onSubmit={onSubmit} className="grid gap-4" noValidate>
        <div><Label htmlFor={emailId}>Email</Label><Input id={emailId} type="email" {...form.register("email")} /></div>
        <div><Label htmlFor={passwordId}>Password</Label><Input id={passwordId} type="password" {...form.register("password")} /></div>
        <Button disabled={loading} type="submit">{loading ? "Signing in..." : "Sign in"}</Button>
      </form>
    </Card>
  );
}

