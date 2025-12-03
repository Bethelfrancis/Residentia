import { useEffect, useState } from "react";
import Button from "./ui/Button";
import { motion } from "framer-motion";

const Business = () => {
    const image = [
        '/plumber.png',
        '/electrician.png',
        '/cleaner.png',
    ]

    const [index, setIndex] = useState(0); 

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % image.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div>
            <hr className="bg-green w-full h-[0.2px]"/>

            <div className="pt-10 px-12 mb-20 max-[700px]:px-3">

                <h3 className="text-xl font-semibold mb-8 text-green">Residentia for Business</h3>

                <div className="max-[1000px]:flex-col flex gap-10">
                    <div className="w-full">
                        <h2 className="text-3xl font-semibold text-green">Business are not left out</h2>

                        <p className="text-xl mt-3 text-black">
                            Residentia enables verified businesses within your community and external permitted businesses a platform to manage their product & services which is advertised to residents on the residentia mobile app.
                        </p>

                        <div className="mt-8">
                            <p className="text-[21px] text-green font-semibold">Benefit</p>
                            <ul className="text-[19px] mt-3 text-black list-disc ml-10 mb-10 space-y-4">
                                <li>
                                    <span className="font-semibold">Targeted Visibility:</span> Showcase your services to organized estates and communities
                                </li>
                                <li>
                                    <span className="font-semibold">More Sales:</span> Access to more customers, which translates to increased sales
                                </li>
                                <li>
                                    <span className="font-semibold">Vetted Business:</span> Every external business and approved by the estate before their product or service is listed.
                                </li>
                            </ul>

                            <Button 
                                bgColor="bg-lemon"
                                textColor="text-green"
                                text="Apply to sell as a Busines Partner"
                            />
                        </div>

                        <div className="flex space-x-8 mt-10">
                            <div className="text-black">
                                <h3 className="font-semibold text-5xl mb-2">+ 150</h3>
                                <p>Businesses registered</p>
                            </div>

                            <div className="text-black">
                                <h3 className="font-semibold text-5xl mb-2">+ 10</h3>
                                <p>Services offered</p>
                            </div>
                        </div>
                    </div>

                    <div className="max-[1000px]:w-full w-[80%] h-[500px] max-[1000px]:h-[650px] flex gap-10 overflow-hidden relative">
                            {image.map((img, i) => (
                                <motion.img
                                    key={i}
                                    src={img}
                                    alt=""
                                    className="w-full min-w-[200px] shrink-0 object-cover rounded-xl"
                                    animate={{ x: `-${index * 100}%` }}
                                    transition={{ type: "tween", duration: 1 }}
                                />
                            ))}
                    </div>
                    
                </div>
 
            </div>
        </div>
    );
}
 
export default Business;