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
import { Dispatch, SetStateAction } from 'react';
type ChildComponentProps = {
    setDataUpdated: Dispatch<SetStateAction<number>>;
};

export const DataDialog = ({ setDataUpdated }: ChildComponentProps) => {
    const [data, setData] = useState("")
    const [title, setTitle] = React.useState('');
    const [isOpen, setIsOpen] = useState(false)


    const onSave =async () => {
        const response = await fetch('/api/json', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: title,
                content:data
            })
        });

        if (response.ok) {
            console.log("Successfully Saved");

        }else
        {
            console.log("not ok");
        }

        setData("")
        setTitle("")
        setIsOpen(false)
        setDataUpdated(prev=>prev+1)



    }
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen} >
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
                <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Data title "/>
                </div>
                <div className="grid gap-4 my-2">
                <Label>JSON Data </Label>
                <CodeMirror value={data} height="400px" extensions={[json()]} onChange={(value)=>setData(value)} />
                </div>
                <DialogFooter >
                    <DialogClose asChild>
                        <Button variant={"outline"}>close </Button>
                    </DialogClose>

                    <Button type={"button"} onClick={ onSave} >save</Button>

                </DialogFooter>
            </DialogContent>



        </Dialog>
    )
}
