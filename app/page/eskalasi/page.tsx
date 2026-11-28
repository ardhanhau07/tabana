"use client"

import "@radix-ui/themes/styles.css";
import { Box, Card, Flex, Theme } from "@radix-ui/themes";
import { Logo } from "@/app/components/common/logo";
import { SideMenu } from '@/app/components/implement/side_menu/sidemenu';

export default function Eskalasi() {
    return (
        <Theme>
            <Flex direction={"row"}>
            <Box>
                <Flex direction={"column"}>
                    <Logo isFull={true}/>
                    <SideMenu active="Ringkasan"/>
                </Flex>
            </Box>
            <Box>
                <Card>
                    BBB
                </Card>
            </Box>
            </Flex>
        </Theme>
    );
}