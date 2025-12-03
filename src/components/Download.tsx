import { motion } from "framer-motion";
import Button from "./ui/Button";

const Download = () => {

    return (
        <div
            className="bg-cover bg-center bg-no-repeat overflow-x-hidden"
            style={{ backgroundImage: `url('/down.png')` }}
        >

            <hr className="bg-green w-full h-[0.2px]"/>

            <div className="max-[1000px]:flex-col max-[1000px]:space-y-16 flex justify-between pt-10 px-12 mt-10 max-[700px]:px-3">

                <div className="w-[50%] max-[1000px]:w-full">
                    <motion.h2 
                        className="text-4xl font-semibold text-green"
                        initial={{ y: -50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.4, ease: "easeOut", delay: 1 }}
                        viewport={{ once: true, amount: 0.8 }}
                    >
                            Start Living Smarter Today
                    </motion.h2>
                    <motion.p 
                        className="text-xl mt-3.5 text-black"
                        initial={{ y: -50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.4, ease: "easeOut", delay: 1 }}
                        viewport={{ once: true, amount: 0.8 }}
                    >
                        Download the Residentia App on Android or iOS
                    </motion.p>

                    <div className="flex max-[550px]:flex-col items-center max-[1000px]:justify-center justify-end-safe space-x-20 max-[550px]:space-x-0 mt-16">
                        <motion.img 
                            src="./qr-code.png" 
                            alt="QR Code"
                            className="max-[700px]:mb-7"
                            initial={{ y: 60, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.4, ease: "easeOut", delay: 0.5, type: "spring", stiffness: 220, damping: 5 }}
                            viewport={{ once: true, amount: 0.8 }}
                        />

                        <motion.div 
                            className="space-y-6"
                            initial={{ y: 60, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.3, ease: "easeOut", delay: 0.5, type: "spring", stiffness: 220, damping: 5 }}
                            viewport={{ once: true, amount: 0.8 }}
                        >
                            <p className="text-xl text-black">Downlaod</p>

                            <Button 
                                bgColor="bg-green"
                                textColor="text-wheat"
                                text="Play Store"
                                icon={
                                    <img 
                                        src="./play.png" 
                                        alt="Play Store Icon"
                                    />
                                }
                            />

                            <Button 
                                bgColor="bg-lemon"
                                textColor="text-green"
                                text="Apple Store"
                                icon={
                                    <img 
                                        src="./apple.png" 
                                        alt="Apple Store Icon"
                                    />
                                }
                            />
                        </motion.div>
                    </div>
                </div>

                <div className="w-1/2 max-[1000px]:w-full max-[1000px]:justify-center flex overflow-x-hidden">
                    <motion.img 
                        src="/phone.png" 
                        alt="Phone" 
                        initial={{ x: 120, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.3, ease: "easeOut", type: "spring", stiffness: 320, damping: 5 }}
                        viewport={{ once: true, amount: 0.7 }}
                    />
                </div>
                 
            </div>
            
    </div>
    );
}
 
export default Download;