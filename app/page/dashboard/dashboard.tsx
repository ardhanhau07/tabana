import { DotFilledIcon } from "@radix-ui/react-icons";
import { Badge, Box, Button, Card, Flex, Heading, Text } from "@radix-ui/themes";
import { File, Send, Sparkles } from "lucide-react";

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

function RekomendAI({title, ringkasan, referensi, status}:{title:string, ringkasan: string, referensi:string, status:string}) {
    return (
        <Card>
            <Flex direction={"column"}>
                <Flex direction={"row"} gap="1"><Sparkles/><Heading size="3">Rekomendasi AI</Heading><Text size="1">AI</Text></Flex>
                <><Heading size="1">{title}</Heading></>
                <Text size="1">{ringkasan}</Text>
                <Flex direction={"row"} gap="1"><File size={15}/><Text size="1">{referensi}</Text></Flex>
            </Flex>
        </Card>
    )
}

function RekomendAI2({pendingCount}:{pendingCount:number}) {
    return (
        <Card>
            {pendingCount > 0?
                <Flex direction={"column"}>
                    <Text size="1">{pendingCount} laporan perlu verifikasi. Usulan AI belum mengubah prioritas atau mengirim petugas.</Text>
                    <Button variant="outline">Tinjau rekomendasi</Button>
                </Flex>
            :
                <Text size="1">Semua dokumen telah terverifikasi.</Text>
            }
        </Card>
    )
}

function Peta() {
    return (
        <Card>
            <Flex direction={"column"} width={"46vw"}>
                <Heading size="3">Peta Situasi</Heading>
                <Text size="1">4 kejadian aktif • Pin mengikuti prioritas yang telah ditetapkan PKD</Text>
                <Card><Flex height={"16vh"}>Peta</Flex></Card>
                <Flex direction={"row"}>
                    <Badge color="green"><Text size="1"> • Rendah</Text></Badge>
                    <Badge color="yellow"><Text size="1"> • Sedang</Text></Badge>
                    <Badge color="orange"><Text size="1"> • Tinggi</Text></Badge>
                    <Badge color="ruby"><Text size="1"> • Kritis</Text></Badge>
                </Flex>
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
                <Button variant="soft" style={{background:"#F97316", color:"white"}}>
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
            <Flex direction={"row"} gap="2">
                <Flex direction={"column"} gap="1">
                    <Peta></Peta>
                </Flex>
                <Flex direction={"column"} gap="1" width={"31vw"}>
                    <Flex direction={"row"} gap="1"><RekomendAI
                        title="Tinjau usulan Kritis untuk KJ-08"
                        ringkasan="Air 80–120 cm, 42 warga belum dievakuasi dan akses utama terputus."
                        referensi="Dasar: LP-0241 & LP-0243 • Terverifikasi 09.20"
                        status="terverifikasi"
                    /></Flex>
                    <Flex direction={"row"} gap="1">
                        <RekomendAI2 pendingCount={6}></RekomendAI2>
                    </Flex>
                </Flex>
            </Flex>
        </Flex>
    )
}