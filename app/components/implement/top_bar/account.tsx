import { DotFilledIcon } from "@radix-ui/react-icons";
import { Avatar, DropdownMenu, Flex, Separator, Spinner, Strong, Text } from "@radix-ui/themes";
import { ChevronDown, CircleQuestionMark, LockKeyhole, RefreshCw, SquareArrowRightExit, User } from "lucide-react";

export function Account({ nama, role,ava,ava_fall }:{
    nama:string,
    role:string,
    ava:string,
    ava_fall:string
}){
    const jam = "09.30"
    const stat = "tersinkron"
    const status ={
        "tersinkron" : <><DotFilledIcon color="green"/>Tersinkron {jam}</>,
        "loading" : <Spinner/>,
        "gagal" : <><DotFilledIcon color="red"/>Gagal</>
    }
    return (
        <DropdownMenu.Root>
            <DropdownMenu.Trigger>
                <Flex gap="1" align="center">
                    <Avatar src={ava} fallback={ava_fall} variant="soft" radius="full"/>
                    <Flex direction={"column"}>
                        <Text size="2"><Strong>{nama}</Strong></Text>
                        <Text size="1" color="gray">{role}</Text>
                    </Flex>
                    <ChevronDown />
                </Flex>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
                <DropdownMenu.Item><User/>Profil saya</DropdownMenu.Item>
                <DropdownMenu.Item><LockKeyhole/>Ubah kata sandi</DropdownMenu.Item>
                <DropdownMenu.Item><RefreshCw/>Status sinkronisasi {status[stat]}</DropdownMenu.Item>
                <DropdownMenu.Item><CircleQuestionMark/>Bantuan</DropdownMenu.Item>
                <Separator orientation="horizontal" size={"4"}/>
                <DropdownMenu.Item><SquareArrowRightExit color="red"/> Logout</DropdownMenu.Item>
            </DropdownMenu.Content>
        </DropdownMenu.Root>
    )
}