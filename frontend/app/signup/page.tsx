"use client";

import { Appbar } from "@/components/Appbar";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import { CheckFeature } from "@/components/CheckFeature";
import { Input } from "@/components/Input";
import axios from "axios";
import { useState } from "react";
import { BACKEND_URL } from "../config";
import { useRouter } from "next/navigation";

export default function() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [name, setName] = useState("")
    const router = useRouter()

    return (
        <div className="bg-bgcolor">
            <Appbar />
            <div className="flex justify-center">
                <div className="flex justify-center pt-8 max-w-4xl">
                    <div className="flex-1 pt-20 px-8">
                        <div className="font-semibold text-2xl pb-4">
                            AI Automation starts and scales with Zapier
                        </div>
                        <div className="pb-6 pt-4">
                            <CheckFeature label="Integrate 9,000+ apps and 300+ AI tools without code" />
                        </div>
                        <div className="pb-6">
                            <CheckFeature label="Build AI-powered workflows in minutes, not weeks" />
                        </div>
                        <CheckFeature label="14-day trial of all premium features and apps" />
                    </div>
                    <div className="flex-1 pt-6 pb-6 mt-12 px-8 border border-gray-200 rounded">
                        <Input label={"Name"} type="text" placeholder="Your Name" onChange={e => {
                            setName(e.target.value)
                        }}></Input>
                        <Input label={"Email"} type="text" placeholder="Your Email" onChange={e => {
                            setEmail(e.target.value)
                        }}></Input>
                        <Input label={"Password"} type="password" placeholder="Password" onChange={e => {
                            setPassword(e.target.value)
                        }}></Input>
                        <div className="pt-6">
                            <PrimaryButton onClick={async () => {
                                const response = await axios.post(`${BACKEND_URL}/api/v1/user/signup`, {
                                    username: email,
                                    password,
                                    name
                                })
                                router.push("/login")
                            }} size="big">Get started free</PrimaryButton>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}