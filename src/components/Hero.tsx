import { motion } from "framer-motion";
import Button from "./ui/Button";

const Hero = () => {
    return (
        <div className="flex flex-col items-center bg-green pt-20 px-12 max-[700px]:px-3 text-center">
            <motion.h1 
                className="text-5xl text-white mt-10 leading-16 w-[80%] max-[700px]:w-full"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 1 }}
            >
                Smart, Secure, and Seamless Community Management 
            </motion.h1>
            <motion.p 
                className="text-white mt-8 w-[80%] max-[700px]:w-full"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 1.5 }}
            >
                Residentia is a modern digital solution designed to simplify how estates and communities operate, from seamless payments to secure access control and real-time communication.
            </motion.p>

            <motion.div 
                className="flex items-center justify-around flex-wrap mt-8 space-x-10"
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 1.8 }}
            >
                <Button 
                    bgColor="bg-lemon"
                    textColor="text-green"
                    text="Register Estate"
                />

                <Button 
                    bgColor="bg-white"
                    textColor="text-black"
                    text="Get the App"
                />
            </motion.div>

            <motion.img 
                initial={{ y: 70, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 2 }}
                src="/hero-img.png" 
                alt="Dashboard Image" 
                className="mt-9 "
            />
        </div>
    );
}
 
export default Hero;