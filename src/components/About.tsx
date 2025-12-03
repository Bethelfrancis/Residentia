import { motion } from "framer-motion";

const About = () => {
    const about = [
        {
            icon: '/resident.png',
            label: 'Resident Management',
            desc: 'Create & manage residents with ease, with accurate records of dependents and registered vehicles.'
        },
        {
            icon: '/s-dollar.png',
            label: 'Finanacial Governance',
            desc: 'Create levies and fees seamlessly, configure billing rules, track payments, and publish automated generated  financial reports anytime.'
        },
        {
            icon: '/access.png',
            label: 'Access Control & Security',
            desc: 'Add & manage security guards, Monitor visitor logs, authorize or revoke access permissions, and enhance estate-wide security visibility.'
        },
        {
            icon: '/complaints.png',
            label: 'Complaints & Incidents',
            desc: 'View and resolve service requests, complaints, and maintain detailed incident logs to support smooth day-to-day estate management.'
        },
        {
            icon: '/utilities.png',
            label: 'Utilities & Maintenance',
            desc: 'Manage utility management, schedule maintenance and repairs, and streamline facility bookings and rental requests—all in one integrated system.'
        },
        {
            icon: '/communications.png',
            label: 'Estate Communications',
            desc: 'Estate admin can send announcements, residents can alert security guards in cases of suspected threats in real time.'
        },
    ]


    return (
        <div className="flex flex-col items-center pt-10 px-12 max-[700px]:px-3 text-center text-black mb-10">

            <motion.h2 
                className="text-3xl font-semibold"
                initial={{ y: -50, x: 30, opacity: 0 }}
                whileInView={{ y: 0, x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.7 }}
                viewport={{ once: true, amount: 1 }}
            >
                About Residentia
            </motion.h2>

            <motion.p 
                className="text-xl w-[90%] mt-3 max-[700px]:w-full"
                initial={{ y: -50, x: -30, opacity: 0 }}
                whileInView={{ y: 0, x: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
                viewport={{ once: true, amount: 0.4 }}
            >
                Residentia is the smarter way to manage your estate. It delivers seamless resident management, automated and easy estate levy collection, better communication, reliable reporting without stressing your Financial Secretary, and stronger security—keeping residents, estate admins, and security teams connected and fully in control.
            </motion.p>

            <div className="grid grid-cols-3 max-[1000px]:grid-cols-2 max-[550px]:grid-cols-1 justify-center max-[550px]:gap-0 gap-20 mt-20">
                {
                    about.map(abt => (
                        <motion.div 
                            key={abt.label} 
                            className="bg-wheat w-72 h-72 flex flex-col items-center p-4 text-center rounded-lg shadow-xl mb-10"
                            initial={{ y: 60, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.6, type: "spring", stiffness: 320, damping: 10 }}
                        >
                            <img 
                                src={abt.icon} 
                                alt={abt.label} 
                                className="w-10 mb-6"
                            />
                            <h3 className="text-xl font-semibold mb-2">{abt.label}</h3>
                            <p className="text-[17px]">
                                {abt.desc}
                            </p>
                        </motion.div>
                    ))
                }
                        
            </div>
        </div>
    );
}
 
export default About;