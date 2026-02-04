import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function LanguageToggle() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-3xl font-semibold tracking-tight">Language</h1>
        <p className="text-muted-foreground">Choose your preferred language.</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Choose language</CardTitle>
          <CardDescription>Wire this to i18n later.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button type="button" variant="secondary">
            English
          </Button>
          <Button type="button" variant="outline">
            हिंदी
          </Button>
          <Button type="button" variant="outline">
            বাংলা
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
