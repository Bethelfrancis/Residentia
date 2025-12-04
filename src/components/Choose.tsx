// import { motion, useScroll, useTransform } from "framer-motion";
// import { useRef, useState, useLayoutEffect } from "react";

// const Choose = () => {
//     const reason = [
//         {
//             num: '1',
//             label: 'Seamless Experience',
//             desc: 'Designed for residential communities, providing tools that improve daily operations, enhance oversight, and streamline estate management without complexity.'
//         },
//         {
//             num: '2',
//             label: 'Stronger Security',
//             desc: 'Every visitor, vehicle, and entry point is digitally verified and logged, giving estates unprecedented transparency, and real-time monitoring at every gate'
//         },
//         {
//             num: '3',
//             label: 'Communication',
//             desc: 'Announcements, alerts, and notifications are delivered instantly, ensuring residents and management never miss critical updates and eliminating scattered communication channels.'
//         },
//         {
//             num: '4',
//             label: 'Effective Residence Mgt.',
//             desc: 'Designed for residential communities, providing tools that improve daily operations, enhance oversight, and streamline estate management without complexity.'
//         },
//         {
//             num: '5',
//             label: 'Issue Resolution',
//             desc: 'Announcements, alerts and notifications are delivered instantly ensuring resident and management never miss critical updates and eliminating scattered communication channels.'
//         },
//         {
//             num: '6',
//             label: 'Scaleabe & easy to use',
//             desc: 'Whether manageing 20 or 20,000 people units, Residentia grow with your estate while remaining intuitive for residents, admin and security tearms alike.'
//         },
//     ]
        
//     const containerRef = useRef<HTMLDivElement | null>(null);
//     const sliderRef = useRef<HTMLDivElement | null>(null);
//     const [maxMove, setMaxMove] = useState(0);

//     const { scrollYProgress } = useScroll({
//         target: containerRef,
//         offset: ["start start", "end end"],
//     });

//     useLayoutEffect(() => {
//         const updateMovement = () => {
//             if (!sliderRef.current) return;

//             const sliderWidth = sliderRef.current.scrollWidth;
//             const screenWidth = window.innerWidth;
//             const move = sliderWidth - screenWidth;

//             setMaxMove(move > 0 ? move : 0);
//         };

//         updateMovement();
//         window.addEventListener("resize", updateMovement);

//         return () => window.removeEventListener("resize", updateMovement);
//     }, []);

//     const xTransform = useTransform(scrollYProgress, [0, 1], [0, -maxMove]);

//     return (
//         <div
//             ref={containerRef}
//             className="w-full h-[450vh]"
//         >
//             <hr className="bg-green w-full h-[0.2px]" />

//             <div className="sticky top-0 h-screen text-center pt-10 px-6 overflow-hidden">
//                 <h2 className="text-3xl font-semibold">Why Choose Residentia</h2>
//                 <p className="text-lg mt-4 mx-auto">
//                     Residentia helps residents, admin and security personnel stay connected and in control<br />
//                     Residentia is the ultimate digital solution for managing modern residential estates and gated communities. Whether you're a resident, admin, or security guard, Residentia brings simplicity, transparency, and security to everyday living all in one place.
//                 </p>

//                 <motion.div
//                     ref={sliderRef}
//                     style={{ x: xTransform }}
//                     className="flex gap-20 py-20 justify-start items-center w-fit mx-auto will-change-transform"
//                 >
//                     {reason.map((item) => (
//                         <div key={item.num} className="min-w-[320px] text-left">
//                             <div className="flex justify-center items-center bg-lemon font-semibold rounded-full w-9 h-9 text-lg mb-3">
//                                 {item.num}
//                             </div>
//                             <div className="border-r border-green pr-3">
//                                 <h3 className="text-[20px] font-semibold mb-2">{item.label}</h3>
//                                 <p className="text-[15px]">{item.desc}</p>
//                             </div>
//                         </div>
//                     ))}
//                 </motion.div>
//             </div>
//         </div>
//     );
// };

// export default Choose;

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useLayoutEffect, useEffect } from "react";

const Choose = () => {
    const reason = [
        {
            num: '1',
            label: 'Seamless Experience',
            desc: 'Designed for residential communities, providing tools that improve daily operations, enhance oversight, and streamline estate management without complexity.'
        },
        {
            num: '2',
            label: 'Stronger Security',
            desc: 'Every visitor, vehicle, and entry point is digitally verified and logged, giving estates unprecedented transparency, and real-time monitoring at every gate'
        },
        {
            num: '3',
            label: 'Communication',
            desc: 'Announcements, alerts, and notifications are delivered instantly, ensuring residents and management never miss critical updates and eliminating scattered communication channels.'
        },
        {
            num: '4',
            label: 'Effective Residence Mgt.',
            desc: 'Designed for residential communities, providing tools that improve daily operations, enhance oversight, and streamline estate management without complexity.'
        },
        {
            num: '5',
            label: 'Issue Resolution',
            desc: 'Announcements, alerts and notifications are delivered instantly ensuring resident and management never miss critical updates and eliminating scattered communication channels.'
        },
        {
            num: '6',
            label: 'Scaleabe & easy to use',
            desc: 'Whether manageing 20 or 20,000 people units, Residentia grow with your estate while remaining intuitive for residents, admin and security tearms alike.'
        },
    ];

    const containerRef = useRef<HTMLDivElement | null>(null);
    const sliderRef = useRef<HTMLDivElement | null>(null);
    const [maxMove, setMaxMove] = useState(0);

    // --- RESPONSIVE SCROLL OFFSET (TS SAFE) ---
    type OffsetValue = "start start" | "start center" | "end end";
    type ScrollOffset = [OffsetValue, OffsetValue];

    const [scrollOffset, setScrollOffset] = useState<ScrollOffset>([
        "start start",
        "end end"
    ]);

    useEffect(() => {
        const updateOffset = () => {
            if (window.innerWidth <= 550) {
                setScrollOffset(["start center", "end end"]);
            } else {
                setScrollOffset(["start start", "end end"]);
            }
        };

        updateOffset();
        window.addEventListener("resize", updateOffset);
        return () => window.removeEventListener("resize", updateOffset);
    }, []);

    // useScroll with responsive offset
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: scrollOffset,
    });

    // Movement calculation
    useLayoutEffect(() => {
        const updateMovement = () => {
            if (!sliderRef.current) return;

            const sliderWidth = sliderRef.current.scrollWidth;
            const screenWidth = window.innerWidth;
            const move = sliderWidth - screenWidth;

            setMaxMove(move > 0 ? move : 0);
        };

        updateMovement();
        window.addEventListener("resize", updateMovement);
        return () => window.removeEventListener("resize", updateMovement);
    }, []);

    const xTransform = useTransform(scrollYProgress, [0, 1], [0, -maxMove]);

    return (
        <div ref={containerRef} className="w-full h-[450vh]">
            <hr className="bg-green w-full h-[0.2px]" />

            <div className="sticky top-0 h-screen text-center pt-10 px-6 overflow-hidden">
                <h2 className="text-3xl font-semibold">Why Choose Residentia</h2>

                <p className="text-lg mt-4 mx-auto">
                    Residentia helps residents, admin and security personnel stay connected and in control<br />
                    Residentia is the ultimate digital solution for managing modern residential estates and gated communities. Whether you're a resident, admin, or security guard, Residentia brings simplicity, transparency, and security to everyday living all in one place.
                </p>

                <motion.div
                    ref={sliderRef}
                    style={{ x: xTransform }}
                    className="flex gap-20 py-20 justify-start items-center w-fit mx-auto will-change-transform"
                >
                    {reason.map((item) => (
                        <div key={item.num} className="min-w-[320px] text-left">
                            <div className="flex justify-center items-center bg-lemon font-semibold rounded-full w-9 h-9 text-lg mb-3">
                                {item.num}
                            </div>
                            <div className="border-r border-green pr-3">
                                <h3 className="text-[20px] font-semibold mb-2">{item.label}</h3>
                                <p className="text-[15px]">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default Choose;
