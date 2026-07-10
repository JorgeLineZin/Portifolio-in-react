import {
  Card,
  // CardAction,
  CardContent,
  // CardDescription,
  // CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const tabs = [
  {
    name: "Sobre mim",
    value: "sobre mim",
    content: "Esta é a aba sobre mim",
  },
  {
    name: "Sobre o site",
    value: "sobre o site",
    content: "Esta é a aba sobre o site",
  },
  {
    name: "Minha historia",
    value: "minha historia",
    content: "Esta é a aba minha historia",
  },
]

export function About() {
  return (
    <div className="flex min-h-screen justify-center bg-gray-100 pt-10">
      <Card className="h-[800px] w-[1650px]">
        <CardHeader>
          <CardTitle>Sobre</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue={tabs[0].value} className="w-full max-w-sm">
            <TabsList
              variant="line"
              className="w-full rounded-none border-b p-0"
            >
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="border-0 group-data-horizontal/tabs:after:bottom-[-0.5px]"
                >
                  {tab.name}
                </TabsTrigger>
              ))}
            </TabsList>
            {tabs.map((tab) => (
              <TabsContent key={tab.value} value={tab.value}>
                <p className="p-4 text-sm text-muted-foreground">
                  {tab.content}
                </p>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

export default About
