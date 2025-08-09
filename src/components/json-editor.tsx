import React from 'react'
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
    return (
        <Card className="mt-5" >
            <CardHeader>
                <CardTitle>Saved JSON Data</CardTitle>
                <CardDescription>view and share your saved JSON Data</CardDescription>
            </CardHeader>

            <CardContent>
                <DataTable />
            </CardContent>


            <CardFooter >
                <DataDialog />
            </CardFooter>

        </Card>
    )
}
export default JsonEditor
