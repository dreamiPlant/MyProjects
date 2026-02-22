"use client"
import { motion } from "framer-motion";


interface BannerProps {
  skills: string [];
}

export default function Banner({skills}:BannerProps) {
    const skillsCollect = skills.concat(skills)

    return (
        <div className="w-screen overflow-hidden">
        <motion.div className="flex flex-row gap-4 left-0"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          ease: "linear",
          duration:15,
          repeat: Infinity,
          repeatType: "reverse"
        }}>
            {skillsCollect.map((skill, index) =>
                <p key={index} className=" pointer-events-none border border-hotBlue flex h-8 w-fit items-center justify-center gap-2 px-2 text-nowrap text-hotBlue">
                    {skill}
                </p>
            )}
        </motion.div>
        </div>
    )
}