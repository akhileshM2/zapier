"use client";

import { useRouter } from "next/navigation";
import { Feature } from "./buttons/Feature";
import { PrimaryButton } from "./buttons/PrimaryButton"
import { SecondaryButton } from "./buttons/SecondaryButton";

export const Hero = () => {
    const router = useRouter();
    return (
        <div>
            <div className="flex justify-center">
                <div className="text-4xl font-semibold text-center pt-8 max-w-md">
                    Automate as fast as you can type
                </div>
            </div>
            <div className="flex justify-center">
                <div className="text-xl font-normal text-center pt-8 max-w-2xl">
                    Zapier gives teams one place to set guardrails, manage model access, and see everything — so everyone can build with AI confidently, on any model, without waiting for permission.
                </div>
            </div>
            <div className="flex justify-center pt-8">
                <PrimaryButton onClick={() => { router.push("/signup") }} size="big">Get started free</PrimaryButton>
                <div className="pl-4">
                    <SecondaryButton onClick={() => {}} size="big">Contact Sales</SecondaryButton>
                </div>
            </div>
            <div className="flex justify-center pt-8">
                <Feature title={"Free forever "} subtitle={"for core features"} />
                <Feature title={"More apps "} subtitle={"than any other platform"} />
                <Feature title={"Cutting-edge "} subtitle={"AI features"} />
            </div>
        </div>
    )
}