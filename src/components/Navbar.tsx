import { useState } from "react";
import Button from "./ui/Button";
import { motion } from "framer-motion";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <motion.div 
            className="w-full fixed bg-green flex items-center justify-between px-12 max-[700px]:px-3 py-5 z-20"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <img 
                src="/logos.png" 
                alt="Residentia Logo" 
                className="w-40" 
            />

            <ul className="max-[1000px]:hidden flex items-center gap-8 text-white">
                <li>Home</li>
                <li>About Us</li>
                <li>Contact Us</li>
                <li>Pricing & Planing</li>
            </ul>

            <div className="max-[1000px]:hidden flex gap-5">
                <Button 
                    bgColor={''}
                    textColor={'text-lemon'}
                    text={'Create Account'}
                />

                <Button 
                    bgColor={'bg-lemon'}
                    textColor={'text-green'}
                    text={'Sign In'}
                />
            </div>

            
            {/* Hambuger Menu */}
            <div
                className="max-[1000px]:flex hidden flex-col gap-1 cursor-pointer z-30"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                <span className={`w-8 h-1 bg-white rounded transition ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`w-8 h-1 bg-white rounded transition ${menuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`w-8 h-1 bg-white rounded transition ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>

            {/* Sidebar */}
             <ul
                className={`fixed top-0 right-0 w-[80%] flex flex-col items-center justify-between gap-6 text-lg h-full bg-lemon text-green font-semibold py-20 px-8 transition-transform duration-300 
                ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <li>Home</li>
                <li>About Us</li>
                <li>Contact Us</li>
                <li>Pricing & Planing</li>
                <Button 
                    bgColor={'bg-lemon'}
                    textColor={'text-green'}
                    text={'Sign In'}
                />
                <Button 
                    bgColor={'bg-green'}
                    textColor={'text-lemon'}
                    text={'Create Account'}
                />
            </ul>
            
        </motion.div>
    );
}
 
export default Navbar;