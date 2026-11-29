import { Avatar, DropdownMenu, Flex, Strong, Text } from "@radix-ui/themes";
import { ChevronDown } from "lucide-react";

export function Account({ nama, role,ava,ava_fall }:{
    nama:string,
    role:string,
    ava:string,
    ava_fall:string
}){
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
                <DropdownMenu.Item>Logout</DropdownMenu.Item>
            </DropdownMenu.Content>
        </DropdownMenu.Root>
    )
}