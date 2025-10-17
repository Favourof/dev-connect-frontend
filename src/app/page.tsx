import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-background to-muted p-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-foreground">DevConnect</h1>
          <p className="text-muted-foreground">
            Share your projects. Collaborate with developers.
          </p>
        </div>

        <div className="flex gap-3 justify-center pt-4">
          <Link href="/login">
            <Button variant="default" size="lg">
              Sign In
            </Button>
          </Link>
          <Link href="/signup">
            <Button variant="outline" size="lg">
              Create Account
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
