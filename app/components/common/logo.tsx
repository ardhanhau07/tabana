import Image from 'next/image'

import { Avatar, Flex, Grid, Heading, Text, ThemePanel } from "@radix-ui/themes";

export interface SidebarProps {
    isFull : Boolean
}

export function Logo({ isFull }:SidebarProps){
    return (
        <Grid align="center" columns="1" gap="1" p="2" style={{maxWidth:"250px"}}>
            {isFull?
                <Flex direction={"row"} gap="1">
                    <Image
                        src="/Logo Tabana 5.ico"
                        width={34}
                        height={34}
                        alt="tabana"
                    />
                    <Flex direction={"column"}>
                            <Heading size={"5"}>tabana</Heading>
                            <Text size={"1"} color='gray'>KOORDINASI BNPB</Text>
                    </Flex>
                </Flex>
                : 
                <Image
                    src="/Logo Tabana 5.ico"
                    width={34}
                    height={34}
                    alt="Tabana"
                />
            }
        </Grid>
    )
}