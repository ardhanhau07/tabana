import { Box, Button, Card, Flex, Heading, Text } from "@radix-ui/themes";
import { Send } from "lucide-react";

function CardSummaryInfo({title, content, detail}:{title:string, content:string, detail:string}) {
    return (
    <Card style={{width:"210px"}}>
        <Flex direction={"column"}>
            <Text size="1" color="gray">{title}</Text>
            <Heading>{content}</Heading>
            <Text size="1" color="gray">{detail}</Text>
        </Flex>
    </Card>
    )
}

export default function DashboardContent() {
    return (
        <Flex direction={"column"} gap="2" style={{background:"#F9FAFB"}}>
            <Flex direction={"row"} align={"center"}>
                <Flex direction={"column"}>
                    <Heading>Ringkasan operasi</Heading>
                    <Text size="1" color="gray">Pantau situasi dan tentukan respons di Kabupaten Bandung.</Text>
                </Flex>
                <Box width={"40vw"}/>
                <Button variant="soft" style={{background:"#F97316", color:"white"}} align={"center"}>
                    <Send /> Buat penugasan
                </Button>
            </Flex>
            <Flex direction={"row"} gap="2">
                <CardSummaryInfo title="Laporan baru"
                    content={"24"}
                    detail={"Hari ini, sejak " + "00.00"}
                />
                <CardSummaryInfo title="Menunggu verifikasi"
                    content={"6"}
                    detail={"Dari " + 24 + "laporan baru"}
                />
                <CardSummaryInfo title="Kejadian aktif"
                    content={"4"}
                    detail={1 + " kritis • " + 1 + " tinggi"}
                />
                <CardSummaryInfo title="Tugas berjalan"
                    content={"8"}
                    detail={4 + " ditampilkan di pantauan"}
                />
                <CardSummaryInfo title="Tempat evakuasi penuh"
                    content={"1/4"}
                    detail={"Cangkuang Wetan"}
                />
            </Flex>
        </Flex>
    )
}