"use client"
import React, {useState} from 'react'
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import DataTable from "@/components/data-table";
import {DataDialog} from "@/components/data-dialog";
const JsonEditor = () => {

    const [dataUpdated, setDataUpdated] = useState<number>(0)

    return (
        <Card className="mt-5" >
            <CardHeader>
                <CardTitle>Saved JSON Data</CardTitle>
                <CardDescription>view and share your saved JSON Data</CardDescription>
            </CardHeader>

            <CardContent>
                <DataTable dataUpdated={dataUpdated} />
            </CardContent>


            <CardFooter >
                <DataDialog setDataUpdated={setDataUpdated}  />
            </CardFooter>

        </Card>
    )
}
export default JsonEditor
