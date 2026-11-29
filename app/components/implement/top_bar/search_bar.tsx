import { DotFilledIcon } from "@radix-ui/react-icons";
import { Avatar, Badge, Box, Flex, Separator, Strong, Text, TextField } from "@radix-ui/themes";
import { Bell, Search } from "lucide-react";
import { Account } from "./account";

export default function SearchBar() {
    return (
        <Flex direction={"row"} align="center" p="1" gap="2">
            <TextField.Root placeholder="Cari laporan, kejadian, atau tugas..." style={{width:"300px", color:"#F9FAFB"}} variant="soft">
                <TextField.Slot>
                    <Search height="16" width="16" />
                </TextField.Slot>
            </TextField.Root>
            <Box width={"33vw"}></Box>
            <Badge color="green"><DotFilledIcon/>Tersinkron</Badge>
            <Flex direction={"row"} align={"center"}>
                <Bell/> <Text color="orange" size="1">3</Text>
            </Flex>
            <Separator orientation="vertical" size={"2"}/>
            <Account
                nama="Rina Anggraini"
                role="Koordinator PKD"
                ava="A"
                ava_fall="RA"
            />
        </Flex>
    )
}