'use client'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import Image from 'next/image'
import z from "zod"
import { useSession } from "next-auth/react"

export type UserForm = {
  imageUrl?: string
  nickName : string
}

const editProfileSchema = z.object({
        user: z.string(),
        nickname: z.string().min(1, {
            message: "Nickname lest 1 Char.",
        }),
        imageUrl: z.string(),
    })
type editProfileSchemaType = z.infer<typeof editProfileSchema>

const editProfile = () => {

    const {data: session} = useSession()

        const form = useForm<editProfileSchemaType>({
            resolver: zodResolver(editProfileSchema),
            defaultValues:{
                user:"",
                nickname:"",
                imageUrl:"",
            },
        })

        function onSubmit(values: z.infer<typeof editProfileSchema>){
            console.log(values)
        }

        return(
            <Form {...form}>
                {session ? (<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                        control={form.control}
                        name="user"
                        render={({ field }) => (
                        <div className="flex justify-center">
                            <FormItem>
                                <Avatar>
                                    <AvatarImage src='https://github.com/shadcn.png' />
                                    <AvatarFallback>{session.user?.image}</AvatarFallback>
                                </Avatar>
                                <h2 className="text-4xl font-bold place-items-center">
                                    <FormLabel>{session.user?.name}</FormLabel>
                                </h2>
                            </FormItem>
                        </div>
                        )}
                    />               
                    <FormField
                        control={form.control}
                        name="nickname"
                        render={({ field }) => (
                        <div className="flex justify-center">
                            <FormItem >
                                <FormLabel>ชื่อเล่น</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Ninja" {...field} />
                                    </FormControl>
                                <FormDescription>
                                </FormDescription>
                                <FormMessage />
                                <Button className='bg-primary-500' type="submit">บันทึกข้อมูล</Button>
                            </FormItem>
                        </div>
                        )}
                    />
                </form>) : (<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                        control={form.control}
                        name="user"
                        render={({ field }) => (
                            <div className="flex justify-center">
                                <FormItem>
                                <Image
                                    src='/Default-user-image.svg'
                                    alt='Default-user-image'
                                    width={152}
                                    height={152} 
                                />
                                <h2 className="text-4xl font-bold place-items-center">
                                    <FormLabel>ผู้ใช้งานทั่วไป</FormLabel>
                                </h2>
                                </FormItem>
                                
                            </div>
                        )}
                    />              
                    <FormField
                        control={form.control}
                        name="nickname"
                        render={({ field }) => (
                         <div className="flex justify-center">
                                <FormItem >
                                    <FormLabel>ชื่อเล่น</FormLabel>
                                    <FormControl>
                                        <Input placeholder="ชื่อเล่น" {...field} />
                                    </FormControl>
                                    <FormDescription>
                                    </FormDescription>
                                    <FormMessage />
                                    <Button className='bg-primary-500' type="submit">บันทึกข้อมูล</Button>
                                </FormItem>
                                
                        </div>
                        )}
                    />
                    
                </form>)
                }
            </Form>
        )

}

export default editProfile