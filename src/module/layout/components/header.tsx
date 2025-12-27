"use client"

import { Unplug, Search } from "lucide-react"
import { UserButton, useUser } from "@clerk/nextjs"
import SearchBar from "./searchbar"
import InviteMember from "./invite-member"
import Workspace from "./workspace"
// import SearchBar from ''


const Header = () => {

    const { user } = useUser();

    return (
        <header className="grid grid-cols-5 grid-rows-1 gap-2 overflow-x-auto overflow-hidden p-2 border">
            <div className="col-span-2 flex items-center justify-between space-x-2 hover:cursor-pointer hover:opacity-80 ml-4">
                <Unplug size={28} className="text-indigo-400"></Unplug>
            </div>
            <div className='col-span-1 flex items-center justify-between space-x-2'>
                <div className="border-animation relative p-[1px] rounded flex-1 self-stretch overflow-hidden flex items-center justify-center" aria-hidden="true">
                    <SearchBar />
                </div>
            </div>
            <div className='col-span-2 flex items-center justify-end space-x-2 hover:cursor-pointer hover:opacity-80'>
                <InviteMember />
                {/* @ts-ignore */}
                <Workspace></Workspace>

                <UserButton
                    appearance={{
                        elements: {
                            avatarBox:
                                "w-20 h-20 border border-gray-300 hover:scale-105 transition",
                        },
                    }}
                />

            </div>
        </header>
    )
}

export default Header

