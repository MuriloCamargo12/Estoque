'use client'
import { IconFileTime, IconHome, IconLogout, IconMenu2Filled, IconPackageImport, IconX } from "@tabler/icons-react";
import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import ConfirmAction from "./ConfirmAction";

export default function SideBar() {
    const [isOpen, setOpen] = useState(false)
    const [confirmAction, setConfirmAction] = useState(false)
    const pathName = usePathname()

    const router = useRouter()

    function handleLogout() {
        localStorage.removeItem("token");
        router.push("/login");
    }

    return (
        <>
            {confirmAction && <ConfirmAction action={handleLogout} setIsOpen={setConfirmAction} />}

            <aside data-aos="fade-right" className="flex hidden md:block md:flex flex-col gap-3 min-h-screen border-r-2 border-zinc-300 bg-white w-80 shadow-md">
                <div className="flex items-center gap-3 border-b-2 border-zinc-300 p-5" >
                    <div>
                        <IconPackageImport className="text-blue-600" size={70} />
                    </div>
                    <div>
                        <span className="font-semibold text-2xl">Estoque</span>
                    </div>
                </div>
                <div className="flex justify-center">
                    <Link href={'/'} className={`flex items-center px-5 py-3 gap-5 cursor-pointer w-5/6  ${pathName === '/' ? 'transition-all duration-300 bg-blue-100 rounded-md text-blue-600' : ''}`}>
                        <span><IconHome size={30} /></span>
                        <span className="text-lg font-semibold">Dashboard</span>
                    </Link>
                </div>
                <div className="flex justify-center">
                    <Link href={'/history'} className={`flex items-center px-5 py-3 gap-5 w-5/6 cursor-pointer ${pathName === '/history' ? 'transition-all duration-300 bg-blue-100 rounded-md text-blue-600' : ''}`}>
                        <span><IconFileTime size={30} /></span>
                        <span className="text-lg font-semibold">Histórico</span>
                    </Link>
                </div>
                <div className="flex justify-center">
                    <button className="flex items-center px-5 py-3 w-5/6 gap-5 cursor-pointer" onClick={() => {
                            setConfirmAction(true)
                            setOpen(false)
                        }}>
                        <span><IconLogout size={30} /></span>
                        <span className="text-lg font-semibold">Sair</span>
                    </button>
                </div>
            </aside>
            <aside className="md:hidden">
                <div className="bg-white w-full flex gap-5 py-5 px-3">
                    <div>
                        <button onClick={() => setOpen(!isOpen)} className="cursor-pointer">
                            <IconMenu2Filled size={40} />
                        </button>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-blue-600">
                            <IconPackageImport size={40} />
                        </span>
                        <span className="text-2xl font-semibold">
                            Estoque
                        </span>
                    </div>
                </div>
                {
                    isOpen && (
                        <div
                            onClick={() => setOpen(false)}
                            className="fixed inset-0 bg-black/40 z-50"
                        />
                    )
                }

                <div className={`
        fixed top-0 left-0 z-50
        h-screen w-72 bg-white shadow-xl
        transition-all duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
    `}>

                    <div className="flex items-center gap-3 border-b border-zinc-200 p-5">

                        <div className="flex items-center">
                            <button onClick={() => setOpen(false)}>
                                <IconX size={40} />
                            </button>
                        </div>

                        <IconPackageImport
                            className="text-blue-600"
                            size={50}
                        />

                        <span className="font-semibold text-2xl">
                            Estoque
                        </span>

                    </div>

                    <div className="flex flex-col gap-2 p-4">

                        <Link href={'/'} className={`flex items-center gap-5 px-5 py-3 rounded-md ${pathName === '/' ? 'transition-all duration-300 bg-blue-100 rounded-md text-blue-600' : ''}`}>

                            <IconHome size={28} />

                            <span className="font-semibold">
                                Dashboard
                            </span>

                        </Link>

                        <Link href={'/history'} className={`flex items-center gap-5 px-5 py-3 rounded-md ${pathName === '/history' ? 'transition-all duration-300 bg-blue-100 rounded-md text-blue-600' : ''}`}>

                            <IconFileTime size={28} />

                            <span className="font-semibold">
                                Histórico
                            </span>

                        </Link>

                        <button className="flex items-center gap-5 px-5 py-3 rounded-md" onClick={() => {
                            setConfirmAction(true)
                            setOpen(false)
                        }}>
                            <IconLogout size={28} />

                            <span className="font-semibold">
                                Sair
                            </span>

                        </button>

                    </div>

                </div>

            </aside>
        </>
    )
}