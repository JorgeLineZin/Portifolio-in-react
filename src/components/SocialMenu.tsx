import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import {
  IconBrandGithub,
  IconBrandInstagram,
  IconMail,
  IconBrandLinkedin,
} from "@tabler/icons-react"
import { CircleX } from "lucide-react"

function openSite(link: string) {
  window.open(link, "_blank", "noopener,noreferrer")
}

type ButtonProps = React.ComponentProps<typeof Button>

interface SocialMenuProps extends ButtonProps {
  title: string
}

export function SocialMenu(props: SocialMenuProps) {
  const { title, ...buttonProps } = props

  return (
    <Sheet>
      <SheetTrigger render={<Button {...buttonProps} />}>{title}</SheetTrigger>
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>Meus Contatos</SheetTitle>
          <SheetDescription>Entre em contato</SheetDescription>
        </SheetHeader>
        <div className="no-scrollbar flex gap-1 overflow-y-auto px-4">
          <Button onClick={() => openSite("https://github.com/JorgeLineZin")}>
            <IconBrandGithub /> GitHub
          </Button>
          <Button
            onClick={() =>
              openSite("https://www.instagram.com/jorgefelipe_0w0/")
            }
          >
            <IconBrandInstagram /> Instagram
          </Button>
          <Button>
            <IconBrandLinkedin />
            Linkedin
          </Button>
          <Button>
            <IconMail /> Email
          </Button>
        </div>
        <SheetFooter>
          <SheetClose
            render={
              <Button variant="outline">
                <CircleX />
                Fechar
              </Button>
            }
          />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
