import React from 'react'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {format} from "date-fns"
const DataTable = () => {

    const data = [
        {
            id: 1,
            name: "Test",
            createdAt: new Date(),
        },
        {
            id: 2,
            name: "Test 2",
            createdAt: new Date(),

        },
        {
            id: 3,
            name: "Test 3",
            createdAt: new Date(),
        }
    ]
    return (
        <Table className="table table-striped">

            <TableHeader>
                <TableRow>
                    <TableHead >Name</TableHead>
                    <TableHead>Created At</TableHead>
                    <TableHead><span className='sr-only'>Share</span></TableHead>
                </TableRow>
            </TableHeader>

            <TableBody>
                {data.map((data) => (
                    <TableRow key={data.id}>
                        <TableCell className="font-medium">{data.name}</TableCell>
                        <TableCell>{format(new Date(data.createdAt), 'MMMM d, yyyy')}</TableCell>
                    </TableRow>

                ))}
            </TableBody>

        </Table>
    )
}
export default DataTable
