import { Button } from "@radix-ui/themes";

export interface ISelectable {
    id: string,
    active: boolean,
    children: React.ReactNode,
    label: string
}

export function SelectableButton({id, active, children, label}:ISelectable){
    return (
        <Button 
            key={id}
            id={id} color={active?"orange":"gray"} 
            variant={active?"soft":"ghost"}
            style={{display:"flex", width:"200px", justifyContent:"left"}}
            ml={active?"0":"3"}
            mb={"1"}
        >
            <div id={id} style={{marginRight:active?"0px":"5px"}}>
                {children}
            </div>
            <div id={id} style={{textAlign:"left"}}>
                {label}
            </div>
        </Button>
    )
}