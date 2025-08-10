import {NextRequest, NextResponse} from "next/server";
import { currentUser} from "@clerk/nextjs/server";
import prisma from "@/lib/db";

export async function POST(req:NextRequest) {

    const user  = await currentUser();
    const id= user?.id

    if(!id) {
        return NextResponse.json({ error: 'Unauthorized'}, { status: 401 })
    }

    const {name,content}= await req.json()


    try{
    const json= await prisma.jsonData.create({
        data :{
            name:name,
            content:content,
            userId:id,
        }

    })
      return NextResponse.json({json},{ status: 200})

    }catch(err){
        NextResponse.json({error: 'Internal Server Error', status: 500})

    }

}


export async function GET() {

    const user  = await currentUser();
    const id= user?.id

    if(!id) {
        return NextResponse.json({ error: 'Unauthorized'}, { status: 401 })
    }


    try{
        const json = await prisma.jsonData.findMany({
            where: { userId:id},
            orderBy: { createdAt: 'desc'},
            select: {
                id: true,
                name: true,
                createdAt: true
            }
        });
        console.log(json)
        return NextResponse.json(json);
    }catch(err){
        NextResponse.json({error: 'Internal Server Error', status: 500})

    }

}