"use client"

import { DaftarLaporan, DaftarLaporanProps } from '@/app/components/dashboard/daftar_laporan'
import React from 'react'
import "@radix-ui/themes/styles.css";
import { Box, Card, Flex, Grid, TextField, Theme } from "@radix-ui/themes";
import { Logo } from "@/app/components/common/logo";
import { SideMenu } from '@/app/components/implement/side_menu/sidemenu';
import { Search } from 'lucide-react';
import SearchBar from '@/app/components/implement/top_bar/search_bar';
import DashboardContent from './dashboard';

interface Tab {
  title: string
  link: string,
  index: number
}

export default function Dashboard() {
    const tabs: Tab[] = [
        {
            title: 'Baru',
            link: '#0',
            index : 1
        },
        {
            title: 'Ditangani',
            link: '#0',
            index : 2
        },
        {
            title: 'Selesai',
            link: '#0',
            index : 3
        },
        {
            title: 'Ditolak',
            link: '#0',
            index : 4
        },
    ]
    const laporan_baru: DaftarLaporanProps[] = [
        {
            id:"12",
            nama:"Nama Laporan1",
            status:'Bahaya',
            prioritas:1,
            gambar:"AAAA",
            children: <div></div>
        },
        {
            id:"12",
            nama:"Nama Laporan2",
            status:'Bahaya',
            prioritas:1,
            gambar:"AAAA",
            children: <div></div>
        }
    ]
    const side_menus : {menu:string, link:string}[] = [
        {
            menu: "Daftar Laporan",
            link: "#"
        },
        {
            menu: "Prioritas",
            link: "#"
        },
        {
            menu: "Penugasan",
            link: "#"
        },
        {
            menu: "Eskalasi",
            link: "#"
        },
        {
            menu: "Tempat Evakuasi",
            link: "#"
        },
    ]
    const [openTab, setOpenTab] = React.useState(1);
    
    return (
        <Theme>
            <Flex direction={"row"}>
                <Box>
                    <Flex direction={"column"}>
                        <Logo isFull={true}/>
                        <SideMenu active="Ringkasan"/>
                    </Flex>
                </Box>
                <Flex direction={"column"}>
                    <SearchBar />
                    <DashboardContent/>
                </Flex>
            </Flex>
        </Theme>
    );
}