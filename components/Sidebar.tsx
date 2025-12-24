"use client";
import React, { useState } from 'react'
import {HomeIcon,Layers2Icon,ShieldCheckIcon,CoinsIcon} from "lucide-react"
import Logo from './Logo';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import { buttonVariants } from './ui/button';
import { Sheet, SheetTrigger } from './ui/sheet';

const routes= [
    {
        href:"",
        label:"Home",
        Icon:HomeIcon,
    },
    {
        href:"workflows",
        label:"Workflows",
        Icon:Layers2Icon,
    },
    {
        href:"credentials",
        label:"Credentials",
        Icon:ShieldCheckIcon,
    },
    {
        href:"billing",
        label:"Billing",
        Icon:CoinsIcon,
    },
    
    



];

function DesktopSidebar() {
    const pathname = usePathname();
    const activeRoute = 
    routes.find(
        (route) => route.href.length > 0 && pathname.includes
        (route.href)
    ) || routes[0];
  return (
    <div className="hidden relative md:block min-w-[280px] h-screen overflow-hidden w-fullbg-primary/5
    dark:bg-secondary/30 dark:text-foreground text-muted-foreground
    border-r-2 border-separate">
        <div className="flex items-center justify-center gap-2 border-b-[1px] border-separate p-4">
            <Logo />
        </div>
        <div className="p-2"> TODO CREDITS</div>
        <div className="flex flex-col p-2 ">
            {routes.map(route=>(
                <Link key={route.href} href={route.href} className={buttonVariants({
                    variant: activeRoute.href === route.href ?
                     "sidebarActiveItem":
                    "sidebarItems", 
                })}>
                    <route.Icon size={20}/>
                    {route.label}
                </Link>
            ))}
        </div>
        </div>
  )
  
}
export function MobileSidebar(){
    const [isOpen ,setOpen]=useState(false);
    const pathname = usePathname();
    const activeRoute = 
    routes.find(
        (route) => route.href.length > 0 && pathname.includes
        (route.href)
    ) || routes[0];
    return <div className=" block border-separate bg-background md:hidden ">
        <nav className="container  flex items-center justify-between px-8 ">
            <Sheet open={isOpen} onOpenChange={setOpen}>
                <SheetTrigger asChild></SheetTrigger>
            </Sheet>
            </nav> </div>;
}

export default DesktopSidebar