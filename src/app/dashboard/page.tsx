import React from 'react'
import JsonEditor from "@/components/json-editor";
const DashboardPage = () => {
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
