"use client"
import React, {useState} from 'react'
import {
    Dialog, DialogClose,
    DialogContent,
    DialogDescription, DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import CodeMirror from '@uiw/react-codemirror';
import { json } from '@codemirror/lang-json';
export const DataDialog = () => {
    const [data, setData] = useState("")
    const [title, setTitle] = React.useState('');
    return (
        <Dialog >
            <DialogTrigger asChild>
               <Button variant={"outline"}>create new data</Button>
            </DialogTrigger>

            <DialogContent className="maw-w-4xl "  >
                <DialogHeader>
                    <DialogTitle>JSON Editor</DialogTitle>
                    <DialogDescription>
                        edit and save your JSON data
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 my-2">
                <Label>JSON Name </Label>
                <Input value={data} onChange={(e) => setData(e.target.value)} placeholder="Data title "/>
                </div>
                <div className="grid gap-4 my-2">
                <Label>JSON Data </Label>
                <CodeMirror value={data} height="400px" extensions={[json()]} onChange={(value)=>setData(value)} />
                </div>
                <DialogFooter >
                    <DialogClose asChild>
                        <Button variant={"outline"}>close </Button>
                    </DialogClose>
                    <Button type={"button"} >save</Button>

                </DialogFooter>
            </DialogContent>



        </Dialog>
    )
}
