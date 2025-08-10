import React from 'react'
import Link from "next/link";
import {ExternalLinkIcon} from "lucide-react";
import {Button} from "@/components/ui/button";
import {

    SignInButton,
    SignUpButton,
    SignedIn,
    SignedOut,
    UserButton,
} from '@clerk/nextjs'
const NavBar = () => {
    return (
        <div className="sticky top-0 z-50 bg-background border-b px-4 sm:px-6 lg:px-8  ">

          <div className="flex items-center justify-between  mx-auto max-w-4xl  h-15 ">


              <div className=" flex items-center justify-between gap-3 ">

                  <Link className="flex items-center justify-between gap-1 " href="/">
                      <ExternalLinkIcon className='h-6 w-6' />
                      <span className='font-bold text-m '>sharejson.</span>

                  </Link>

                  <nav> <Link href="/dashboard" className="text-m font-meduim text-muted-foreground transition-colors hover:text-foreground ">Dashboard</Link> </nav>
              </div>
              <SignedOut>
                  <SignInButton mode='modal'>
                      <Button variant='outline'>Sign in</Button>
                  </SignInButton>
              </SignedOut>
              <SignedIn>
                  <UserButton />
              </SignedIn>

          </div>

        </div>
    )
}
export default NavBar

