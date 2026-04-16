import Button from "@/components/Button";
import { ArrowRight } from "lucide-react";
import { HiSparkles } from "react-icons/hi2";
import Image from "next/image";

const Hero = () => {
    return (
        <section className="pt-30 px-10 flex items-center justify-center">
            <div className="w-[40vw] flex flex-col gap-5">
                <span className="flex items-center justify-center gap-2 px-2 py-1 bg-gray-900 rounded-full w-fit">
                    <div className="bg-[#957fcb] min-h-2 min-w-2 rounded-full"></div>
                    <h2 className="text-gray-400">Now in Enterprise Beta</h2>
                </span>
                <h1 className="text-7xl font-bold">The Agent that <span className="text-[#957fcb]">Understands</span> Your Code.</h1>
                <p className="text-gray-400 text-xl">
                    Obsidian is a high-performance Al code reviewer built for engineering teams who demand precision. Zero configuration, deep context, and zero-latency integration.
                </p>
                <div className="flex items-center justify-start gap-5 mt-5">
                    <button className='cursor-pointer p-3 bg-linear-to-r from-[#a78bf9] to-[#785ef1] rounded-sm text-black font-bold px-3 flex items-center justify-center gap-2'>
                        Deploy CodeSenseAI <ArrowRight />
                    </button>
                    <Button
                        text={'View Documentation'}
                        className={'cursor-pointer border p-3 rounded-sm border-gray-600'}
                    />
                </div>
                <div className="flex items-center justify-start gap-7 mt-7">
                    <span className="text-gray-700 text-sm">TRUSTED BY</span>
                    <div className="flex items-center justify-center gap-3">
                        <span className="text-xl text-gray-400">  HYPERLOOP </span>
                        <span className="text-xl text-gray-400"> NEON-OS </span>
                        <span className="text-xl text-gray-400"> ARCANE</span>
                    </div>
                </div>
            </div>
            <div className="min-w-[60vw] flex items-center justify-end aspect-video relative">
                <Image
                    src="/unnamed.png"
                    alt="Hero"
                    width={500}
                    height={500}
                    className="w-[80%] aspect-video object-cover border-8 border-black rounded-lg"
                />

                <div className="absolute left-40 bottom-10 w-80 h-35 bg-white/5 backdrop-blur-md rounded-xl outline-2 outline-offset-2 outline-[#957fcb3d] flex flex-col items-center justify-start">
                    <div className="text-md font-bold mt-6 ml-10 self-start mb-2 text-[#a78bf9] flex items-center justify-center gap-2">
                        <HiSparkles size={20} />
                        <h2>CodeSenseAI Insight</h2>
                    </div>
                    <p className="text-gray-400 text-sm ml-10 ">
                        <i>&quot;Line 42: This memory allocation is redundant. Removing it will reduce heap pressure by 12%.&quot;</i>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Hero