import Autoplay from "embla-carousel-autoplay"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowUpRight, Mail } from "lucide-react"

type SocialIconProps = {
  name: string
  className?: string
}

function SocialIcon({ name, className }: SocialIconProps) {
  if (name === "GitHub") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1 2.4-.7 2.4-.7.2-.6.5-1.1.8-1.4-2.6-.3-5.3-1.3-5.3-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.1 11.1 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.6-2.7 5.6-5.3 5.9.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    )
  }

  if (name === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5Zm5.25-3.25a1.25 1.25 0 1 1-1.25 1.25 1.25 1.25 0 0 1 1.25-1.25Z" />
      </svg>
    )
  }

  if (name === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M6.94 8.5A1.56 1.56 0 1 0 6.94 5.38a1.56 1.56 0 0 0 0 3.12ZM5.5 9.75h2.88V18H5.5Zm4.83 0h2.76v1.12h.04c.38-.72 1.32-1.48 2.71-1.48 2.9 0 3.44 1.91 3.44 4.39V18h-2.88v-7.3c0-1.74-.03-3.98-2.43-3.98-2.43 0-2.8 1.9-2.8 3.86V18H10.33Z" />
      </svg>
    )
  }

  return <Mail className={className} />
}

const socialLinks = [
  {
    name: "GitHub",
    description: "Veja meus projetos e códigos",
    url: "https://github.com/",
    accent: "from-slate-900 to-slate-700 text-white",
  },
  {
    name: "Instagram",
    description: "Siga meu perfil para novidades",
    url: "https://www.instagram.com/",
    accent: "from-pink-500 to-rose-500 text-white",
  },
  {
    name: "LinkedIn",
    description: "Conecte-se profissionalmente",
    url: "https://www.linkedin.com/",
    accent: "from-sky-600 to-blue-700 text-white",
  },
  {
    name: "E-mail",
    description: "Entre em contato diretamente",
    url: "mailto:seuemail@example.com",
    accent: "from-emerald-500 to-teal-600 text-white",
  },
]

export function SocialCarousel() {
  return (
    <div className="w-full max-w-sm">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-primary">Minhas redes</p>
          <p className="text-xs text-muted-foreground">
            Clique e conheça mais sobre mim
          </p>
        </div>
      </div>

      <Carousel
        opts={{ loop: true, align: "center" }}
        plugins={[
          Autoplay({
            delay: 2500,
            stopOnInteraction: false,
          }),
        ]}
        className="w-full"
      >
        <CarouselContent>
          {socialLinks.map((social) => {
            const isMail = social.url.startsWith("mailto:")

            return (
              <CarouselItem key={social.name}>
                <div className="p-1">
                  <Card className="overflow-hidden border-border/60 bg-background/80 shadow-sm backdrop-blur">
                    <CardContent className="flex aspect-4/3 flex-col items-start justify-between p-6">
                      <div
                        className={`inline-flex rounded-2xl bg-linear-to-br ${social.accent} p-3 shadow-lg`}
                      >
                        <SocialIcon name={social.name} className="h-6 w-6" />
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold">{social.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {social.description}
                        </p>
                      </div>

                      <a
                        href={social.url}
                        target={isMail ? undefined : "_blank"}
                        rel={isMail ? undefined : "noreferrer"}
                        className="inline-flex items-center gap-2 text-sm font-medium text-primary transition hover:gap-3"
                      >
                        Visitar
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            )
          })}
        </CarouselContent>

        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />
      </Carousel>
    </div>
  )
}
