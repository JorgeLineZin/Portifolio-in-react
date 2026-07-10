// import { Button } from "@/components/ui/button"
// import { SocialMenu } from "@/components/SocialMenu"
import { Separator } from "@/components/ui/separator"
import { SocialCarousel } from "@/components/SocialCarousel"
import avatar from "@/assets/avatar.png"

export function Home() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-linear-to-br from-background via-background to-secondary" />
        <div className="absolute top-0 right-0 -z-10 h-96 w-96 bg-primary/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 -z-10 h-96 w-96 bg-blue-500/20 blur-3xl" />
      </div>

      <div className="container mx-auto flex items-center justify-center px-4 py-20 md:min-h-screen md:py-0">
        <div className="grid w-full items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Texto */}
          <div className="space-y-6">
            <div className="inline-block">
              <span className="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                👋 Bem-vindo ao meu portfólio
              </span>
            </div>

            <div>
              <p className="text-sm font-medium text-primary">Olá, eu sou o</p>
              <h1 className="mt-2 text-5xl font-bold tracking-tight md:text-7xl">
                Lipe
              </h1>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-muted-foreground md:text-3xl">
                Estudante de ADS
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Apaixonado por programação
              </p>
            </div>

            <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
              Estou constantemente aprendendo e evoluindo meus conhecimentos na
              area da TI. Meu objetivo é sempre aprender mais e mais
              <Separator orientation="horizontal" className="mt-5" />
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {/* <SocialMenu
                title="Entre em contato"
                variant="outline"
                className="rounded-full border-primary/20 bg-background/80 px-5 shadow-sm backdrop-blur hover:bg-primary/5"
              /> */}
              <SocialCarousel />
            </div>
          </div>

          {/* Avatar */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-primary/30 to-blue-500/30 blur-2xl" />
            <div className="relative">
              <img
                src={avatar}
                alt="Avatar do Lipe"
                className="h-80 w-80 rounded-3xl border-2 border-border object-cover shadow-2xl md:h-96 md:w-96"
              />
              <div className="absolute -right-4 -bottom-4 flex h-32 w-32 items-center justify-center rounded-2xl border border-border bg-background/80 shadow-lg backdrop-blur">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">ADS</p>
                  <p className="text-xs text-muted-foreground">
                    Análise e Desenvolvimento de Sistemas
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home
