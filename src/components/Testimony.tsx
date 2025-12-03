import { useState } from "react";

const Testimonial = () => {
    const testimonial = [
        {
            name: 'Omolara',
            image: '/omolara.png',
            occ: 'Resident',
            desc: '“As a resident, the worst feeling is reporting an issue and not knowing whether anyone saw it or having to physically meet my landlord to report incidents verbally. Residentia removes that anxiety completely. The reporting experience is simple, and I can track the status of my requests—from when they are logged to when someone is assigned and when the issue is resolved. I even get push notifications when progress is updated. It makes me feel heard and valued, and honestly, it’s the smoothest community management system I’ve used. It sets a new standard for transparency and accountability in estate living.”'
        },
        {
            name: 'Kelvin',
            image: '/john.png',
            occ: 'Landlord',
            desc: '“Managing multiple tenants in different buildings used to require spreadsheets, reminders, and lots of follow-up. Residentia has consolidated everything. Tenant updates, maintenance reports, billing communication, and audit history, into one clean dashboard. I particularly appreciate how the platform documents every interaction and resolution, giving me complete visibility without needing to call managers for updates. It has made me more confident and professional in how I manage my properties and strengthened the trust my tenants have in my operations”'
        },
        {
            name: 'John',
            image: '/john.png',
            occ: 'Landlord',
            desc: '“Before now, visitors could just reference someone at the gate, and sometimes the wrong people were allowed in. But since our estate adopted Residentia, every visitor entry is logged, approved digitally, and instantly visible to residents and admins. I especially love the pre-authorization feature. If I’m expecting a guest, delivery, or technician, I simply approve them on the app, and the security team sees it immediately. It reduces delays, reduces arguments at the gate, and gives a sense of control. Residentia has made our estate safer, eliminated undocumented entry, and given everyone confidence that access is being managed professionally.”'
        }
    ]

    const [index, setIndex] = useState(0);

    const handlePrev = () => {
        setIndex((prev) => (prev === 0 ? testimonial.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setIndex((prev) => (prev === testimonial.length - 1 ? 0 : prev + 1));
    };

    const current = testimonial[index];

    return (
        <div className="pt-20 px-12 max-[700px]:px-3 text-center text-black mb-10">

            <h2 className="text-3xl font-semibold">What Our Users Say</h2>

            <p className="text-xl mt-5">{current.desc}</p>

            <div className="flex justify-between mt-20 items-center">

                <div className="flex items-center text-left gap-4">
                    <img 
                        src={current.image} 
                        alt={`${current.name} Profile`} 
                        className="w-20 h-20 rounded-full object-cover"
                    />
                    <div>
                        <h4 className="text-xl font-semibold">{current.name}</h4>
                        <p>{current.occ}</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <img 
                        src="/left.png" 
                        alt="Previous"
                        className="w-12 h-12 cursor-pointer"
                        onClick={handlePrev}
                    />
                    <img 
                        src="/right.png" 
                        alt="Next"
                        className="w-12 h-12 cursor-pointer"
                        onClick={handleNext}
                    />
                </div>
            </div>

            <div className="flex justify-center mt-10 gap-1">
                {testimonial.map((_, i) => (
                    <span
                        key={i}
                        className={`w-4 h-2.5 rounded-full ${
                            i === index ? "bg-green w-7" : "bg-gray-400"
                        }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Testimonial;
