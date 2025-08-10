"use client"
import React, {useEffect, useState} from 'react'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {format} from "date-fns"
import Link from "next/link";
import {ShareIcon} from "lucide-react";
interface dataType {
    id: string
    name: string
    createdAt: Date
}
const DataTable = ({dataUpdated}: {dataUpdated:number}) => {
    const [data, setData] = useState<dataType[]>([])
    const [loading, setLoading] = useState(false)


    const getData = async () => {
        try {

        setLoading(true)
        const response = await fetch("/api/json");
        if (response) {
            const data = await response.json()
            setData(data)
        }else {

            throw new Error("Could not fetch data")
        }

        } catch (e) {

            console.error(e)


        }finally {
            setLoading(false)
        }


    }

    useEffect( ()=>{
         getData()
    },[dataUpdated])

    if(loading){
        return <p>waiting for data</p>
    }
    return (
    <>

            {data.length ?
                <Table className="table table-striped">
            <TableHeader>
                <TableRow>
                    <TableHead >Name</TableHead>
                    <TableHead>Created At</TableHead>
                    <TableHead><span className='sr-only'>Share</span></TableHead>
                </TableRow>
            </TableHeader>

            <TableBody>

                { data.map((data) => (
                    <TableRow key={data.id}>
                        <TableCell className="font-medium">{data.name}</TableCell>
                        <TableCell>{format(new Date(data.createdAt), 'MMMM d, yyyy')}</TableCell>
                        <TableCell><Link href={`/${data.id}`}><ShareIcon className={"h-4 w-4"} /></Link></TableCell>
                    </TableRow>

                ))}

            </TableBody>
                </Table>

                : <div className="text-center my-5" >Not DATA for the moment</div>}
    </>

    )
}
export default DataTable
