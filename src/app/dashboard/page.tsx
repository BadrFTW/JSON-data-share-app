import React from 'react'
import JsonEditor from "@/components/json-editor";
import {currentUser} from "@clerk/nextjs/server";
import prisma from "@/lib/db";
import {redirect} from "next/navigation";


const DashboardPage = async  () => {
    const user = await currentUser()
    if(!user) {
        return redirect("/");
    }
    const loggedUser = await prisma.user.findUnique({where: {clerkUserId: user.id}});
    if(!loggedUser) {
        await prisma.user.create({
            data:{
                clerkUserId:user.id,
                name:`${user.firstName}.${user.lastName}`,
                imageUrl:user.imageUrl,
                email:user.emailAddresses[0].emailAddress,
            }
        })
    }
    return (
        <div>
        <div className="space-y-2 mt-10">
            <h1 className='font-bold text-3xl'>Dashboard</h1>
            <p className="text-muted-foreground text-sm">Manage your data and share it with others</p>


        </div>

        <JsonEditor />

        </div>
    )
}
export default DashboardPage
