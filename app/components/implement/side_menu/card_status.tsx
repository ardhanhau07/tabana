import { DotFilledIcon } from "@radix-ui/react-icons"
import { Badge, Box, Card, Flex, Grid, Heading, Text } from "@radix-ui/themes"
import { Dot } from "lucide-react"

export function CardStatus({  }:{
    
}){
    return (
        <Box maxWidth={"180px"} m="3">
            <Card style={{backgroundColor:"#F9FAFB"}} variant="ghost">
                <Heading size="3" color="gray">WILAYAH AKTIF</Heading>
                <Text size="2">KABUPATEN BANDUNG</Text>
                <Flex direction={"row"}>
                    <Text size="2" color="gray">JAWA BARAT</Text><Dot color="gray"/><Text size="2" color="gray">PKD</Text>
                </Flex>
                <Badge color="green"><DotFilledIcon/>Terhubung ke pusat</Badge>
            </Card>
        </Box>
    )
}