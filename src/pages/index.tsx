import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function App() {
  return (
    <main className="h-screen flex items-center justify-center bg-linear-to-br from-indigo-900 to-purple-800 p-4">
      <Card className="w-[380px] text-center shadow-2xl">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary">Sensor Control Center</CardTitle>
          <CardDescription className="mt-2 text-muted-foreground">
            Monitor and manage your connected sensors and devices.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-lg text-foreground/80">
            Get real-time data, configure settings, and control your environment.
          </p>
          <Button className="w-full text-lg">
            Open Dashboard
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}

export default App;
