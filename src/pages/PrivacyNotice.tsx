import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyNotice() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-3xl font-semibold tracking-tight">Privacy Notice</h1>
        <p className="text-muted-foreground">What this app stores and what it doesn’t.</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Data storage</CardTitle>
          <CardDescription>Simple and transparent for the demo.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>
            This app uses <span className="font-medium text-foreground">local storage</span> to keep a demo login session.
          </p>
          <ul className="list-inside list-disc space-y-1">
            <li>Stored: your email (for display) + a session timestamp.</li>
            <li>Not stored: passwords, health records, location, contacts.</li>
            <li>Cleared on logout: session is removed and you’re returned to Home.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
