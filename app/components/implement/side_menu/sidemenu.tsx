import { ClipboardIcon, ExclamationTriangleIcon, TokensIcon } from "@radix-ui/react-icons"
import { SelectableButton } from "../../common/selectable_button"
import { ArrowUpRight, ClipboardList, Flag, House, LayoutPanelTop, RefreshCcw, TriangleExclamationPoint, Users } from "lucide-react"
import { Grid, Text } from "@radix-ui/themes"
import { CardStatus } from "./card_status"
import { CardInfo } from "./card_info"

export function SideMenu({ active }: { id?: string; active?: string }){
    const menus:{label:string, icon:React.ReactNode}[]=[{
        label : "Ringkasan",
        icon : <LayoutPanelTop/>
    }, {
        label : "Laporan Masuk",
        icon: <ClipboardList/>
    }, {
        label : "Keadian",
        icon: <TriangleExclamationPoint/>
    }, {
        label : "Prioritas",
        icon: <Flag/>
    }, {
        label : "Penugasan",
        icon: <Users/>
    }, {
        label : "Tempat Evakuasi & Sumberdaya",
        icon: <House/>
    }, {
        label : "Eskalasi",
        icon: <ArrowUpRight/>
    }, {
        label : "Sinkronisasi",
        icon: <RefreshCcw/>
    }
    ]
    const role: string = "Pusat Komando Daerah"
    return (
        <Grid align="center" columns="1" gap="1" p="2" style={{maxWidth:"250px"}}>
            <Text size="1" color="gray">
                {role}
            </Text>
            {menus.map((menu, index) => (
                <SelectableButton
                    key={index.toString()}
                    id={index.toString()}
                    label={menu.label}
                    active={active == menu.label}
                >
                    <div id={index.toString()} style={{color:active == menu.label?"orange":"gray"}}>
                        {menu.icon}
                    </div>
                </SelectableButton>
            ))}
            <CardStatus/>
            <CardInfo/>
        </Grid>
    )
}