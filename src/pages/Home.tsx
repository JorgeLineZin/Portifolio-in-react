// import { Button } from "@/components/ui/button"
import { SocialMenu } from "@/components/SocialMenu"

export function Home() {
  return (
    <div className="flex min-h-svh bg-[#FAFAFA] p-6">
      <h1 className="text-black">Página principal</h1>

      <SocialMenu title="Redes" variant="secondary"/>
    </div>
  )
}

export default Home
