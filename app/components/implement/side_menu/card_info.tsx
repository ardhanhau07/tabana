import { DotFilledIcon } from "@radix-ui/react-icons"
import { Badge, Box, Card, Flex, Grid, Heading, Text } from "@radix-ui/themes"
import { Dot, ShieldCheck } from "lucide-react"

export function CardInfo({  }:{
    
}){
    return (
        <Box maxWidth={"180px"} m="3" >
            <Card  variant="ghost">
                <Grid align="center" columns="1" gap="1" p="0" style={{maxWidth:"250px"}}>
                    <ShieldCheck color="red"/>
                    <Heading size="1" >Keputusan tetap di PKD</Heading>
                    <Text size="1" color="gray">AI merekomendasikan. PKD meninjau dan mengonfirmasi.</Text>
                </Grid>
            </Card>
        </Box>
    )
}