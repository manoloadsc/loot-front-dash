import { ModeToggle } from "@/components/mode-togle";
import { AppSidebar } from "@/components/siderBar/AppSideBar";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import "flag-icon-css/css/flag-icons.min.css";
import { Bookmark } from "lucide-react"

export default function Settings() {
  return (
    <>
      <SidebarProvider className="overflow-y-auto">
        <AppSidebar />
        <SidebarInset className="overflow-y-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 justify-between">
            <SidebarTrigger className="h-4 w-4" />

            <div className="flex items-center gap-4">
              <ModeToggle />

              {/* {notificationDrawer ? (
              <NotificationDrawer
                className="hover:bg-accent"
                hasMore={hasMore}
                isLoading={isLoading}
                lastItemRef={lastItemRef}
                deleteNotification={deleteNotification}
                data={notifications}
              />
            ) : (
              <NotificationProductsDropdown
                className="hover:bg-accent"
                lastItemRef={lastItemRef}
                hasMore={hasMore}
                deleteNotification={deleteNotification}
                isLoading={isLoading}
                data={notifications}
              />
            )} */}
            </div>
          </header>

          <div className="w-full flex p-10 flex-col gap-6">
            <div className="flex flex-col gap-3 w-full">
              <h2 className="font-bold text-2xl">Configurações</h2>
              <p className="text-sm mb-6">
                Ajustes as configurações da plataforma como voce quiser!
              </p>
              <Separator />
            </div>
            <div className="flex justify-between w-full items-center">
              <div className="flex flex-col gap-3">
                <h2 className="font-bold text-2xl">Moeda</h2>
                <p className="text-sm mb-6">Altere a moeda padrão do sistema</p>
              </div>

              <Select>
                <SelectTrigger className="w-[280px]">
                  <SelectValue placeholder="Selecione a sua moeda: " />
                </SelectTrigger>

                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="USD">
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <span
                          className="flag-icon flag-icon-us"
                          style={{ marginRight: 10, borderRadius: 1 }}
                        ></span>
                        Dólar
                      </div>
                    </SelectItem>
                    <SelectItem value="BRL">
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <span
                          className="flag-icon flag-icon-br"
                          style={{ marginRight: 10, borderRadius: 1 }}
                        ></span>
                        Real
                      </div>
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <Separator />

            <div className="flex justify-between w-full items-center">
              <div className="flex flex-col gap-3">
                <h2 className="font-bold text-2xl">Idioma</h2>
                <p className="text-sm mb-6">Altere o idioma padrão do sistema</p>
              </div>

              <Select>
                <SelectTrigger className="w-[280px]">
                  <SelectValue placeholder="Selecione seu idioma: " className="font-bold" />
                </SelectTrigger>

                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="en">
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <span
                          className="flag-icon flag-icon-us"
                          style={{ marginRight: 10, borderRadius: 1 }}
                        ></span>
                        Ingles
                      </div>
                    </SelectItem>
                    <SelectItem value="pt-br">
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <span
                          className="flag-icon flag-icon-br"
                          style={{ marginRight: 10, borderRadius: 1 }}
                        ></span>
                        Português (Brasil)
                      </div>
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <Separator />

            <div>
              <Button className="bg-green-400 flex gap-2" > <Bookmark className="h-5" /> <div> Salvar alterações </div> </Button>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
